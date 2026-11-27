{extend name="$theme_block" /}
{block name="header"}
<div class="w-top-img dask-column-hero" style="background: url('{$static_url}image/zl-timg.png') center center; background-size:auto 100%;">
    {include file="global/nav"}
    <div class="container index-search">
        <div class="row">
            <h2 class="col-12"><img src="{$static_url}image/zl-img-icon.png"></h2>
            <h3 class="col-12">{$theme_config['column']['navbar_text']|default=L('随心写作,自由表达')}</h3>
            <div class="col-12">
                <a href="{:url('article/publish')}" class="btn btn-primary px-4 btn-lg">{:L('开始装逼')}</a>
            </div>
        </div>
    </div>
</div>
{/block}
{block name="main"}
<div class="container">
    <div class="row n-tab align-content-center">
        <ul class="dask-pjax-tabs nav nav-pills w-100">
            <li class="nav-item"><a class="nav-link {if $sort=='new'}active{/if}" data-pjax="tabMain" href="{:url('column/index')}">{:L('最新')}</a></li>
            <li class="nav-item"><a class="nav-link {if $sort=='hot'}active{/if}" data-pjax="tabMain" href="{:url('column/index',['sort'=>'hot'])}">{:L('热门')}</a></li>
            <li class="nav-item"><a class="nav-link {if $sort=='recommend'}active{/if}" data-pjax="tabMain" href="{:url('column/index',['sort'=>'recommend'])}">{:L('推荐')}</a></li>
            {if get_setting('column_enable') != 'N'}
            <li class="nav-item ms-auto float-end me-2 d-xs-none">
                <a href="{:url('column/apply')}" class="me-2 btn btn-primary btn-sm px-3">{:L('申请专栏')}</a>
                <a href="{:url('column/my')}" class=" btn btn-outline-primary btn-sm px-3">{:L('我的专栏')}</a>
            </li>
            {/if}
        </ul>
    </div>
</div>
<div class="container">
    <div id="tabMain">
        {if !empty($list)}
        <div class="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-3">
            {volist name="list" id="v"}
            <div class="col z-list">
                <div class="dask-card dask-card__body dask-column-card">
                    <a href="{:url('column/detail',['id'=>$v['id']])}" class="dask-column-card__head">
                        <img src="{:safe_url($v['cover'] ?? '', '/static/common/image/default-cover.svg')}" alt="{$v.name}" class="dask-column-card__avatar" onerror="this.onerror=null;this.src='/static/common/image/default-cover.svg'">
                        <h2 class="dask-column-card__title">{$v.name}</h2>
                    </a>
                    <p class="dask-column-card__desc">{$v.description|raw}</p>
                    <div class="dask-column-card__foot">
                        <div class="dask-column-card__stats">
                            <em>{:L('%s 篇文章',num2string($v.post_count))}</em>
                            <span class="dask-column-card__stats-sep">|</span>
                            <em>{$v.focus_count|num2string} {:L('关注')}</em>
                        </div>
                        <a href="{:url('column/detail',['id'=>$v['id']])}" class="dask-column-card__link">{:L('进入专栏')}</a>
                    </div>
                </div>
            </div>
            {/volist}
        </div>
        {$page|raw}
        {else/}
        <p class="text-center p-3 text-color-info">
            <img src="{$assetBase}common/image/empty.svg">
            <span class="mt-3 d-block ">{:L('暂无记录')}</span>
        </p>
        {/if}
    </div>
    <!--<div class="wenz">
        <a href="{:url('column/apply')}">申请专栏</a>
    </div>-->
</div>
{/block}
