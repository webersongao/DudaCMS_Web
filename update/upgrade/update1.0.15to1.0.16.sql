-- ============================================================================
-- @version    1.0.16
-- @from       1.0.15
-- @summary   顶部导航新增专栏/帮助/话题/专题可配置开关，首页固定常驻
-- @verify     config:nav_column_enable=present
-- @note       幂等，可安全重复执行
-- ============================================================================

INSERT IGNORE INTO `dask_config`
  (`name`, `group`, `title`, `tips`, `type`, `value`, `option`, `sort`, `settings`, `system`, `source`)
VALUES
  ('nav_question_enable', '1', '顶部导航-问答', '顶部导航是否显示「问答」', 'radio', 'Y', '{"Y":"显示","N":"隐藏"}', 60, NULL, 1, 0),
  ('nav_article_enable',  '1', '顶部导航-文章', '顶部导航是否显示「文章」', 'radio', 'Y', '{"Y":"显示","N":"隐藏"}', 61, NULL, 1, 0),
  ('nav_topic_enable',    '1', '顶部导航-话题', '顶部导航是否显示「话题」', 'radio', 'Y', '{"Y":"显示","N":"隐藏"}', 62, NULL, 1, 0),
  ('nav_column_enable',   '1', '顶部导航-专栏', '顶部导航是否显示「专栏」', 'radio', 'Y', '{"Y":"显示","N":"隐藏"}', 63, NULL, 1, 0),
  ('nav_help_enable',     '1', '顶部导航-帮助', '顶部导航是否显示「帮助」', 'radio', 'Y', '{"Y":"显示","N":"隐藏"}', 64, NULL, 1, 0),
  ('nav_feature_enable',  '1', '顶部导航-专题', '顶部导航是否显示「专题」', 'radio', 'Y', '{"Y":"显示","N":"隐藏"}', 65, NULL, 1, 0);

-- 打开新增导航项的 status，首页强制常驻
UPDATE `dask_menu_rule` SET `status`=1 WHERE `name` IN ('column/index','topic/index','help/index','feature/index') AND `group`='nav';
UPDATE `dask_menu_rule` SET `status`=1 WHERE `name`='index/index' AND `group`='nav';
