<form action="{:url('invitation/operate')}" method="post" class="dask-form" id="invitation-form">
    <input type="hidden" name="active_type" value="{$type}">
    <input type="hidden" name="invitation_code" value="{$invitation_code}">
    {if ($type == 'link')}
    <div class="mb-3 d-flex align-items-center gap-2">
        <label class="flex-shrink-0 text-center" style="min-width:42px">{:L('链接')}</label>
        <div class="input-group flex-grow-1">
            <input type="text" name="link" value="{$link}" class="form-control" readonly>
            <button type="button" class="btn btn-outline-secondary" data-action="common-copy-text" data-text="{$link}" title="{:L('复制')}" aria-label="{:L('复制')}">
                <i class="fa fa-copy"></i>
            </button>
        </div>
    </div>
    {else/}
    <div class="mb-3 d-flex align-items-center gap-2">
        <label class="flex-shrink-0 text-center" style="min-width:42px">{:L('邮箱')}</label>
        <input type="email" name="invitation_email" value="" placeholder="{:L('请输入被邀请者邮箱')}" class="form-control flex-grow-1">
    </div>
    {/if}
</form>