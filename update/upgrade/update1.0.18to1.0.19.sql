-- ============================================================================
-- @version    1.0.19
-- @from       1.0.18
-- @summary   调整顶部导航顺序：话题移至专栏之前，其余导航相对顺序不变
-- @verify     table:menu_rule
-- @note       幂等，可安全重复执行
-- ============================================================================

UPDATE `dask_menu_rule` SET `sort` = 10 WHERE `name` = 'index/index' AND `group` = 'nav';
UPDATE `dask_menu_rule` SET `sort` = 20 WHERE `name` = 'question/index' AND `group` = 'nav';
UPDATE `dask_menu_rule` SET `sort` = 30 WHERE `name` = 'article/index' AND `group` = 'nav';
UPDATE `dask_menu_rule` SET `sort` = 40 WHERE `name` = 'topic/index' AND `group` = 'nav';
UPDATE `dask_menu_rule` SET `sort` = 50 WHERE `name` = 'column/index' AND `group` = 'nav';
UPDATE `dask_menu_rule` SET `sort` = 55 WHERE `name` = 'people/lists' AND `group` = 'nav';
UPDATE `dask_menu_rule` SET `sort` = 60 WHERE `name` = 'help/index' AND `group` = 'nav';
UPDATE `dask_menu_rule` SET `sort` = 70 WHERE `name` = 'feature/index' AND `group` = 'nav';
