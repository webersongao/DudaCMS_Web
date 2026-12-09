<div class="dask-auth-dialog" data-auth-root
     data-auth-login-url="{:url('account/login')}"
     data-auth-register-url="{:url('account/register')}">
    <div class="dask-auth-dialog__head">
        <div class="dask-auth-dialog__brand">
            <img src="{:asset('brand/logo-bihu-mark.svg', false)}" alt="{:get_setting('site_name')}">
        </div>
        <div class="dask-auth-dialog__tabs" role="tablist" aria-label="{:L('登录或注册')}">
            <button type="button" class="dask-auth-dialog__tab is-active" data-auth-mode="login" role="tab" aria-selected="true">{:L('登录')}</button>
            {if $register_open}
            <button type="button" class="dask-auth-dialog__tab" data-auth-mode="register" role="tab" aria-selected="false">{:L('注册')}</button>
            {/if}
        </div>
        <button type="button" class="dask-auth-dialog__close" data-auth-close aria-label="{:L('关闭')}">&times;</button>
    </div>

    <div class="dask-auth-dialog__body">
        {if $sms_enabled}
        <div class="dask-auth-dialog__subtabs" data-auth-login-types>
            <button type="button" class="dask-auth-dialog__subtab is-active" data-auth-login-type="password">{:L('密码登录')}</button>
            <button type="button" class="dask-auth-dialog__subtab" data-auth-login-type="mobile">{:L('手机登录')}</button>
        </div>
        {/if}

        <p class="dask-auth-dialog__error" data-auth-error role="alert" aria-live="polite" hidden></p>

        <form class="dask-auth-dialog__form" data-auth-form="login" data-auth-login-panel="password" novalidate>
            {if $captcha_enabled}
            <input type="hidden" name="captcha" data-auth-captcha>
            {/if}
            <label class="dask-auth-dialog__field">
                <span class="visually-hidden">{:L('用户名')}</span>
                <input type="text" name="username" class="dask-form-control" autocomplete="username" placeholder="{if $sms_enabled}{:L('请输入手机号/邮箱/用户名')}{else/}{:L('请输入邮箱/用户名')}{/if}">
            </label>
            <label class="dask-auth-dialog__field">
                <span class="visually-hidden">{:L('密码')}</span>
                <input type="password" name="password" class="dask-form-control" autocomplete="current-password" placeholder="{:L('请输入密码')}">
            </label>
            <div class="dask-auth-dialog__row">
                {if $remember_enable}
                <label class="dask-auth-dialog__remember">
                    <input type="checkbox" name="remember" value="1"> {:L('记住我')}
                </label>
                {else/}
                <span></span>
                {/if}
                <a href="{:url('account/find_password')}" target="_blank" rel="noopener">{:L('忘记密码？')}</a>
            </div>
            <button type="button" class="btn btn-primary w-100 dask-auth-dialog__submit" data-auth-submit>{:L('登录')}</button>
        </form>

        {if $sms_enabled}
        <form class="dask-auth-dialog__form" data-auth-form="login" data-auth-login-panel="mobile" novalidate hidden>
            {if $captcha_enabled}
            <input type="hidden" name="captcha" data-auth-captcha>
            {/if}
            <label class="dask-auth-dialog__field">
                <span class="visually-hidden">{:L('手机号')}</span>
                <input type="tel" id="authLoginMobile" name="mobile" class="dask-form-control" autocomplete="tel" placeholder="{:L('请输入手机号')}">
            </label>
            <div class="dask-auth-dialog__field dask-auth-dialog__code-row">
                <input type="text" name="code" class="dask-form-control" inputmode="numeric" placeholder="{:L('请输入短信验证码')}">
                <button type="button" data-sms="#authLoginMobile" class="btn btn-outline-primary dask-auth-dialog__sms">{:L('获取验证码')}</button>
            </div>
            <div class="dask-auth-dialog__row">
                {if $remember_enable}
                <label class="dask-auth-dialog__remember">
                    <input type="checkbox" name="remember" value="1"> {:L('记住我')}
                </label>
                {else/}
                <span></span>
                {/if}
                <a href="{:url('account/find_password')}" target="_blank" rel="noopener">{:L('忘记密码？')}</a>
            </div>
            <button type="button" class="btn btn-primary w-100 dask-auth-dialog__submit" data-auth-submit>{:L('登录')}</button>
        </form>
        {/if}

        {if $register_open}
        <form class="dask-auth-dialog__form" data-auth-form="register" novalidate hidden>
            {if $captcha_enabled}
            <input type="hidden" name="captcha" data-auth-captcha>
            {/if}
            <label class="dask-auth-dialog__field">
                <span class="visually-hidden">{:L('用户名')}</span>
                <input type="text" name="username" class="dask-form-control" autocomplete="username" placeholder="{$account_hints.username}">
            </label>
            <label class="dask-auth-dialog__field">
                <span class="visually-hidden">{:L('密码')}</span>
                <input type="password" name="password" class="dask-form-control" autocomplete="new-password" placeholder="{$account_hints.password}">
            </label>
            {if $invite_register_enable == 'Y'}
            <label class="dask-auth-dialog__field">
                <span class="visually-hidden">{:L('邀请码')}</span>
                <input type="text" name="invitation_code" class="dask-form-control" placeholder="{:L('请输入邀请码')}">
            </label>
            {/if}
            {if $sms_enabled && ($register_type == 'mobile' || $register_type == 'all')}
            <label class="dask-auth-dialog__field">
                <span class="visually-hidden">{:L('手机号')}</span>
                <input type="tel" id="authRegisterMobile" name="mobile" class="dask-form-control" autocomplete="tel" placeholder="{:L('请输入手机号')}">
            </label>
            <div class="dask-auth-dialog__field dask-auth-dialog__code-row">
                <input type="text" name="code" class="dask-form-control" inputmode="numeric" placeholder="{:L('请输入短信验证码')}">
                <button type="button" data-sms="#authRegisterMobile" class="btn btn-outline-primary dask-auth-dialog__sms">{:L('获取验证码')}</button>
            </div>
            {/if}
            {if $register_type == 'email' || $register_type == 'all'}
            <label class="dask-auth-dialog__field">
                <span class="visually-hidden">{:L('邮箱')}</span>
                <input type="email" name="email" class="dask-form-control" autocomplete="email" placeholder="{:L('请输入邮箱')}">
            </label>
            {/if}
            <details class="dask-auth-dialog__agreement">
                <summary>{:L('注册即代表同意')}《{:L('注册协议')}》</summary>
                <div class="dask-auth-dialog__agreement-body">{$agreement|raw}</div>
            </details>
            <button type="button" class="btn btn-primary w-100 dask-auth-dialog__submit" data-auth-submit>{:L('注册')}</button>
        </form>
        {/if}
    </div>

    <div class="dask-auth-dialog__foot">
        <span>{:L('登录后继续当前操作')}</span>
        {if $register_open}
        <button type="button" class="dask-auth-dialog__link" data-auth-switch-register data-auth-foot-mode="login">{:L('没有账号')}？{:L('去注册')}</button>
        <button type="button" class="dask-auth-dialog__link" data-auth-switch-login data-auth-foot-mode="register" hidden>{:L('已有账号')}？{:L('请登录')}</button>
        {/if}
    </div>

    <input type="hidden" data-auth-token value="{:csrf_token()}">
    <input type="hidden" data-auth-return-url value="{:base64_encode($return_url)}">
</div>
