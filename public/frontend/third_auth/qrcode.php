{extend name="$theme_block" /}
{block name="header"}{/block}
{block name="main"}
<div class="bg-white p-2">
    <p class="text-muted text-center mb-1">请用微信扫码</p>
   <img src="{$img}" width="100%">
</div>

<script type="text/javascript">
    $(document).ready(function () {
        var failCount = 0;
        var timer = setInterval(function () {
            $.get(baseUrl + '/ThirdAuth/wechat_login?token={$token}', function (response) {
                failCount = 0;
                if (response.code == 1)
                {
                    if (response.returnUrl)
                    {
                        parent.window.location.href = response.returnUrl;
                    }
                    else
                    {
                        window.location.reload();
                    }
                }
            }, 'json').fail(function (xhr) {
                xhr.daskErrorHandled = true;
                if (++failCount >= 3) {
                    clearInterval(timer);
                    layer.msg('连接失败，请刷新重试', {icon: 2});
                }
            });
        }, 1500);
    });

    setInterval(function () {
        window.location.reload();
    }, 300000);
</script>
{/block}