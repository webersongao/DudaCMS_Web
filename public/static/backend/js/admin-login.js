/* DudaCMS Admin · login form progressive enhancement. */
(() => {
  'use strict';

  const form = document.getElementById('adminLoginForm');
  if (!form) return;

  const config = window.DASK_ADMIN_LOGIN || {};
  const button = form.querySelector('.login-button');
  const buttonText = form.querySelector('.login-button-text');
  const errorBox = document.getElementById('loginError');
  const LOGIN_TIMEOUT_MS = 15000;
  let submitting = false;

  const setError = (message) => {
    if (!errorBox) return;
    errorBox.textContent = message || '';
    errorBox.classList.toggle('is-visible', Boolean(message));
  };

  const setLoading = (loading) => {
    submitting = loading;
    if (button) button.disabled = loading;
    if (buttonText) buttonText.textContent = loading ? '登录中…' : '登录';
  };

  const readCredentials = () => {
    const username = form.elements.username.value.trim();
    const password = form.elements.password.value;
    const token = form.elements.__token__ ? form.elements.__token__.value : '';
    return {
      username,
      password,
      token,
    };
  };

  // 登录接口必须和当前页面同源，避免反向代理生成 http/其他域名地址时被浏览器拦截。
  const getActionUrl = () => {
    const action = new URL(form.action || '/admin.php/Index/login.html', window.location.href);
    if (action.origin !== window.location.origin) {
      return new URL(action.pathname + action.search, window.location.origin).href;
    }
    return action.href;
  };

  const describeHttpError = (status) => {
    if (status === 400) return '登录请求格式错误，请刷新页面重试';
    if (status === 403) return '登录验证失败，请刷新页面重试';
    if (status === 404) return '登录接口不存在，请检查后台入口配置';
    if (status === 429) return '尝试次数过多，请稍后再试';
    if ([500, 502, 503, 504].includes(status)) return '服务器暂时不可用，请稍后重试';
    return '登录失败，请稍后重试';
  };

  const submitLogin = async () => {
    if (submitting) return;
    setError('');
    let credentials;
    try {
      credentials = readCredentials();
    } catch (error) {
      setError(error.message);
      return;
    }

    setLoading(true);
    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    const timeoutId = controller
      ? window.setTimeout(() => controller.abort(), LOGIN_TIMEOUT_MS)
      : null;
    try {
      const options = {
        method: 'POST',
        credentials: 'same-origin',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
          'X-Requested-With': 'XMLHttpRequest',
        },
        body: new URLSearchParams({
          username: credentials.username,
          password: credentials.password,
          __token__: credentials.token,
          token: credentials.token,
        }),
      };
      if (controller) options.signal = controller.signal;

      const response = await fetch(getActionUrl(), options);
      if (!response.ok) {
        throw new Error(describeHttpError(response.status));
      }

      let result;
      try {
        result = await response.json();
      } catch (error) {
        throw new Error('登录响应格式异常，请刷新页面重试');
      }

      if (result.code > 0) {
        window.location.href = result.url || config.dashboardUrl || '/admin.php';
        return;
      }
      setError(result.msg || result.message || '用户名或密码错误');
    } catch (error) {
      if (error && error.name === 'AbortError') {
        setError('登录请求超时，请稍后重试');
      } else if (error && (error.name === 'TypeError' || error.message === 'Failed to fetch')) {
        setError('网络连接失败，请检查网络后重试');
      } else {
        setError(error.message || '登录失败，请稍后重试');
      }
    } finally {
      if (timeoutId !== null) window.clearTimeout(timeoutId);
      setLoading(false);
    }
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (submitting) return;
    setError('');

    if (!form.elements.username.value.trim()) {
      setError('请输入用户名');
      form.elements.username.focus();
      return;
    }
    if (!form.elements.password.value) {
      setError('请输入密码');
      form.elements.password.focus();
      return;
    }

    if (config.captcha) {
      const holder = window.jQuery ? window.jQuery('#captcha') : null;
      if (!holder || typeof holder.captcha !== 'function') {
        setError('验证码组件加载失败，请刷新页面重试');
        return;
      }
      holder.captcha({ callback: submitLogin });
      return;
    }
    submitLogin();
  });
})();
