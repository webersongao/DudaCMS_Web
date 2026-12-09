/* 全站统一的原生登录/注册弹窗控件。 */
(() => {
  'use strict';

  const DIALOG_CLASS = 'dask-auth-dialog-shell';
  const PENDING_ACTION_KEY = 'dask.authDialog.pendingAction';
  let dialog = null;
  let loading = false;
  let busy = false;
  let currentMode = 'login';
  let currentLoginType = 'password';
  let pendingOptions = {};
  let loadToken = 0;

  const rootOf = () => (dialog ? dialog.querySelector('[data-auth-root]') : null);

  const base64Encode = (text) => {
    const bytes = new TextEncoder().encode(text);
    let binary = '';
    bytes.forEach((byte) => { binary += String.fromCharCode(byte); });
    return window.btoa(binary);
  };

  const endpoint = () => {
    const base = window.baseUrl || window.location.origin;
    const current = window.location.pathname + window.location.search + window.location.hash;
    return String(base).replace(/\/$/, '') + '/account/auth_dialog.html'
      + '?mode=' + encodeURIComponent(currentMode)
      + '&login_type=' + encodeURIComponent(currentLoginType)
      + '&return_url=' + encodeURIComponent(base64Encode(current));
  };

  const ensureDialog = () => {
    if (dialog && document.contains(dialog)) return dialog;
    dialog = document.createElement('dialog');
    dialog.className = DIALOG_CLASS;
    dialog.setAttribute('aria-label', '登录或注册');
    dialog.innerHTML = '<div class="dask-auth-dialog" data-auth-root><div class="dask-auth-dialog__loading">面板加载中…</div></div>';
    document.body.appendChild(dialog);

    dialog.addEventListener('cancel', (event) => {
      event.preventDefault();
      close();
    });
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) {
        close();
        return;
      }
      if (!(event.target instanceof Element)) return;

      const closeButton = event.target.closest('[data-auth-close]');
      if (closeButton) {
        close();
        return;
      }
      const modeButton = event.target.closest('[data-auth-mode]');
      if (modeButton) {
        switchMode(modeButton.getAttribute('data-auth-mode'));
        return;
      }
      const loginTypeButton = event.target.closest('[data-auth-login-type]');
      if (loginTypeButton) {
        switchLoginType(loginTypeButton.getAttribute('data-auth-login-type'));
        return;
      }
      if (event.target.closest('[data-auth-switch-register]')) {
        switchMode('register');
        return;
      }
      if (event.target.closest('[data-auth-switch-login]')) {
        switchMode('login');
        return;
      }
      const submitButton = event.target.closest('[data-auth-submit]');
      if (submitButton) {
        submit(submitButton.closest('form'));
      }
    });
    return dialog;
  };

  const showError = (message) => {
    const root = rootOf();
    const box = root && root.querySelector('[data-auth-error]');
    if (!box) return;
    box.textContent = message || '';
    box.hidden = !message;
  };

  const renderLoadError = (message) => {
    const root = rootOf();
    if (!root) return;
    root.textContent = '';
    const paragraph = document.createElement('p');
    paragraph.className = 'dask-auth-dialog__load-error';
    paragraph.setAttribute('role', 'alert');
    paragraph.textContent = message;
    root.appendChild(paragraph);
  };

  const applyMode = () => {
    const root = rootOf();
    if (!root) return;
    if (currentMode === 'register' && !root.querySelector('[data-auth-mode="register"]')) {
      currentMode = 'login';
    }

    root.querySelectorAll('[data-auth-mode]').forEach((button) => {
      const active = button.getAttribute('data-auth-mode') === currentMode;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    const loginTypes = root.querySelector('[data-auth-login-types]');
    if (loginTypes) loginTypes.hidden = currentMode !== 'login';

    root.querySelectorAll('[data-auth-foot-mode]').forEach((button) => {
      button.hidden = button.getAttribute('data-auth-foot-mode') !== currentMode;
    });

    root.querySelectorAll('[data-auth-login-type]').forEach((button) => {
      const active = button.getAttribute('data-auth-login-type') === currentLoginType;
      button.classList.toggle('is-active', active);
    });

    root.querySelectorAll('[data-auth-form]').forEach((form) => {
      const isCurrent = form.getAttribute('data-auth-form') === currentMode;
      const isLoginPanel = form.getAttribute('data-auth-login-panel') === currentLoginType;
      form.hidden = !isCurrent || (currentMode === 'login' && !isLoginPanel);
    });

    showError('');
  };

  const focusFirstField = () => {
    const root = rootOf();
    if (!root) return;
    const input = root.querySelector('[data-auth-form]:not([hidden]) input:not([type="hidden"]):not([type="checkbox"])');
    if (input) input.focus();
  };

  const switchMode = (mode) => {
    currentMode = mode === 'register' ? 'register' : 'login';
    applyMode();
    focusFirstField();
  };

  const switchLoginType = (type) => {
    currentLoginType = type === 'mobile' ? 'mobile' : 'password';
    applyMode();
    focusFirstField();
  };

  const showDialog = () => {
    if (!dialog) return;
    if (!dialog.open) {
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    }
    focusFirstField();
  };

  const close = (keepPendingAction) => {
    if (!dialog) return;
    loadToken += 1;
    if (dialog.open && typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
    showError('');
    // 用户主动关闭时撤销待续操作；登录成功后由调用方保留，刷新页面后再重放。
    if (!keepPendingAction && window.sessionStorage) {
      try { window.sessionStorage.removeItem(PENDING_ACTION_KEY); } catch (error) { /* 隐私模式下忽略 */ }
    }
  };

  const toast = (message) => {
    if (window.DaskFrontend && typeof window.DaskFrontend.toast === 'function') {
      window.DaskFrontend.toast(message, 'success');
      return;
    }
    if (window.layer && typeof window.layer.msg === 'function') {
      window.layer.msg(message, { time: 2000 });
    }
  };

  const isSameOrigin = (url) => {
    try {
      return new URL(url, window.location.href).origin === window.location.origin;
    } catch (error) {
      return false;
    }
  };

  const isCurrentPage = (url) => {
    try {
      const target = new URL(url, window.location.href);
      const current = new URL(window.location.href);
      return target.pathname === current.pathname && target.search === current.search && target.hash === current.hash;
    } catch (error) {
      return false;
    }
  };

  const setBusy = (button, value) => {
    busy = value;
    if (!button) return;
    if (value) {
      button.dataset.authOriginalText = button.textContent;
      button.textContent = '处理中…';
    } else if (button.dataset.authOriginalText) {
      button.textContent = button.dataset.authOriginalText;
      delete button.dataset.authOriginalText;
    }
    button.disabled = value;
  };

  const buildParams = (root, form) => {
    const params = new URLSearchParams();
    form.querySelectorAll('input, select, textarea').forEach((field) => {
      if (!field.name || field.disabled) return;
      if (field.type === 'checkbox' && !field.checked) return;
      params.set(field.name, field.type === 'checkbox' ? '1' : field.value);
    });
    const token = root.querySelector('[data-auth-token]');
    const returnUrl = root.querySelector('[data-auth-return-url]');
    if (token) params.set('token', token.value);
    if (returnUrl) params.set('return_url', returnUrl.value);
    return params;
  };

  const withCaptcha = (form, done) => {
    const input = form.querySelector('[data-auth-captcha]');
    if (!input) {
      done();
      return;
    }
    const jquery = window.jQuery;
    if (!jquery || !jquery.fn || !jquery.fn.captcha) {
      showError('验证码组件加载失败，请刷新页面重试');
      return;
    }
    const field = jquery(input);
    if (typeof field.captchaCheck === 'function' && field.captchaCheck()) {
      done();
      return;
    }
    field.captcha({ callback: done });
  };

  const handleResult = (result, form, button) => {
    setBusy(button, false);
    if (result && result.__raw !== undefined) {
      showError(String(result.__raw).trim() || '操作失败，请稍后重试');
      return;
    }
    if (result && result.code > 0) {
      const message = result.msg || (currentMode === 'register' ? '注册成功' : '登录成功');
      close(true);
      toast(message);
      if (typeof pendingOptions.onSuccess === 'function') pendingOptions.onSuccess(result);
      const target = result.url;
      if (target && isSameOrigin(target) && !isCurrentPage(target)) {
        window.setTimeout(() => { window.location.href = target; }, 400);
      } else {
        window.setTimeout(() => { window.location.reload(); }, 120);
      }
      return;
    }
    const message = result && (result.msg || result.message);
    showError(message || '操作失败，请稍后重试');
    if (result && result.url && isSameOrigin(result.url)) {
      window.setTimeout(() => { window.location.href = result.url; }, 1200);
    }
  };

  const post = (url, params, form, button) => {
    fetch(url, {
      method: 'POST',
      credentials: 'same-origin',
      headers: {
        Accept: 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
      },
      body: params,
    }).then((response) => response.text()).then((text) => {
      let result;
      try {
        result = JSON.parse(text);
      } catch (error) {
        result = { __raw: text };
      }
      handleResult(result, form, button);
    }).catch(() => {
      setBusy(button, false);
      showError('网络连接失败，请检查网络后重试');
    });
  };

  const submit = (form) => {
    if (!form || busy) return;
    const root = rootOf();
    if (!root) return;
    showError('');
    const button = form.querySelector('[data-auth-submit]');
    const type = form.getAttribute('data-auth-form');
    const url = type === 'register' ? root.dataset.authRegisterUrl : root.dataset.authLoginUrl;
    if (!url) {
      showError('登录地址配置错误，请刷新页面重试');
      return;
    }
    withCaptcha(form, () => {
      const params = buildParams(root, form);
      setBusy(button, true);
      post(url, params, form, button);
    });
  };

  const load = () => {
    if (loading) return;
    loading = true;
    const token = ++loadToken;
    const root = rootOf();
    if (root) root.innerHTML = '<div class="dask-auth-dialog__loading">面板加载中…</div>';

    fetch(endpoint(), {
      credentials: 'same-origin',
      headers: {
        Accept: 'text/html',
        'X-Requested-With': 'XMLHttpRequest',
      },
    }).then((response) => {
      if (!response.ok) throw new Error('HTTP ' + response.status);
      return response.text();
    }).then((html) => {
      if (token !== loadToken) return;
      const trimmed = html.trim();
      if (trimmed.charAt(0) === '{') {
        try {
          const result = JSON.parse(trimmed);
          renderLoadError(result.msg || '登录面板加载失败，请稍后重试');
          showDialog();
          return;
        } catch (error) {
          // 继续按 HTML 处理
        }
      }
      const target = rootOf();
      if (!target) return;
      // 返回的片段自带 data-auth-root，直接注入会形成嵌套 root，
      // 导致 dataset 上的登录/注册地址挂到内层而外层读不到；这里把属性提升到外壳再填入内容。
      const fragment = document.createElement('div');
      fragment.innerHTML = html;
      const loadedRoot = fragment.querySelector('[data-auth-root]');
      if (loadedRoot) {
        Array.from(loadedRoot.attributes).forEach((attr) => target.setAttribute(attr.name, attr.value));
        target.innerHTML = loadedRoot.innerHTML;
      } else {
        target.innerHTML = html;
      }
      applyMode();
      showDialog();
    }).catch(() => {
      if (token !== loadToken) return;
      renderLoadError('登录面板加载失败，请检查网络后重试');
      showDialog();
    }).finally(() => {
      loading = false;
    });
  };

  const open = (options) => {
    pendingOptions = options || {};
    currentMode = pendingOptions.mode === 'register' ? 'register' : 'login';
    currentLoginType = pendingOptions.loginType === 'mobile' ? 'mobile' : 'password';
    const element = ensureDialog();
    if (element.open && rootOf() && rootOf().querySelector('[data-auth-form]')) {
      applyMode();
      showDialog();
      return;
    }
    load();
  };

  window.DaskAuthDialog = { open, close, login: () => open({ mode: 'login' }), register: () => open({ mode: 'register' }) };
})();
