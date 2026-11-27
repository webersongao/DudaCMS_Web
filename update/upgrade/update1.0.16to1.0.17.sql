-- ============================================================================
-- @version    1.0.17
-- @from       1.0.16
-- @summary   统一顶部导航开关说明文案，首页固定常驻逻辑不变
-- @verify     table:config
-- @note       幂等，可安全重复执行
-- ============================================================================

UPDATE `dask_config` SET `tips` = '顶部导航是否显示「问答」' WHERE `name` = 'nav_question_enable';
UPDATE `dask_config` SET `tips` = '顶部导航是否显示「文章」' WHERE `name` = 'nav_article_enable';
UPDATE `dask_config` SET `tips` = '顶部导航是否显示「话题」' WHERE `name` = 'nav_topic_enable';
UPDATE `dask_config` SET `tips` = '顶部导航是否显示「专栏」' WHERE `name` = 'nav_column_enable';
UPDATE `dask_config` SET `tips` = '顶部导航是否显示「帮助」' WHERE `name` = 'nav_help_enable';
UPDATE `dask_config` SET `tips` = '顶部导航是否显示「专题」' WHERE `name` = 'nav_feature_enable';
