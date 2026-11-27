{if isset($keyList) /}
{volist name="keyList" id="field"}
<div class="mb-3">
    <label class="control-label">{$field['title']|htmlspecialchars} </label>
    <div >
        {:widget('form/show',array($field,$info))}
    </div>
</div>
{/volist}
{/if}
<script>
    let isVerify = parseInt("{$info.enable}");
    if(isVerify)
    {
        $('#tabMain input').attr('readonly','readonly').attr('disabled','disabled');
        $('#tabMain textarea').attr('readonly','readonly').attr('disabled','disabled');
        $('#tabMain select').attr('readonly','readonly').attr('disabled','disabled');
    }

    (function () {
        var $tag = $('#tabMain input[name="remark_tag"]');
        if (!$tag.length) {
            return;
        }
        var maxUnits = 20;
        var tip = '认证标签不能超过10个汉字或20个字母';
        var unitOf = function (ch) {
            var code = ch.charCodeAt(0);
            return (code >= 0x3400 && code <= 0x9fff) ? 2 : 1;
        };
        var unitsOf = function (text) {
            var units = 0;
            for (var i = 0; i < text.length; i++) {
                units += unitOf(text.charAt(i));
            }
            return units;
        };
        var truncate = function (text) {
            var units = 0, result = '';
            for (var i = 0; i < text.length; i++) {
                var ch = text.charAt(i);
                var unit = unitOf(ch);
                if (units + unit > maxUnits) {
                    break;
                }
                result += ch;
                units += unit;
            }
            return result;
        };
        $tag.attr('placeholder', '请填写认证标签（最多10个汉字或20个字母）');
        $tag.on('input', function () {
            var value = $(this).val();
            if (unitsOf(value) > maxUnits) {
                $(this).val(truncate(value));
                if (window.layer && layer.msg) {
                    layer.msg(tip);
                }
            }
        });
    })();
</script>