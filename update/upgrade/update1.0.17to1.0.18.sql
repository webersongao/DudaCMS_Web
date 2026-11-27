-- ============================================================================
-- @version    1.0.18
-- @from       1.0.17
-- @summary   清空已入库的 6 条顶部导航开关说明文案，首页固定常驻逻辑不变
-- @verify     table:config
-- @note       幂等，可安全重复执行
-- ============================================================================

UPDATE `dask_config` SET `tips` = '' WHERE `name` = 'nav_question_enable';
UPDATE `dask_config` SET `tips` = '' WHERE `name` = 'nav_article_enable';
UPDATE `dask_config` SET `tips` = '' WHERE `name` = 'nav_topic_enable';
UPDATE `dask_config` SET `tips` = '' WHERE `name` = 'nav_column_enable';
UPDATE `dask_config` SET `tips` = '' WHERE `name` = 'nav_help_enable';
UPDATE `dask_config` SET `tips` = '' WHERE `name` = 'nav_feature_enable';
