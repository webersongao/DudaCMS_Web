-- ============================================================================
-- @version    1.0.15
-- @from       1.0.14
-- @summary   新增“启用专栏”开关；关闭后隐藏专栏列表与申请入口，历史详情页保留
-- @verify     config:column_enable=present
-- @note       幂等，可安全重复执行
-- ============================================================================

INSERT IGNORE INTO `dask_config`
  (`name`, `group`, `title`, `tips`, `type`, `value`, `option`, `sort`, `settings`, `system`, `source`)
VALUES
  ('column_enable', '9', '启用专栏',
   '关闭后前台隐藏专栏列表与申请入口，已有专栏详情页仍可访问',
   'radio', 'Y', '{"Y":"启用","N":"关闭"}', 0, NULL, 1, 0);
