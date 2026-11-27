-- ============================================================================
-- @version    1.0.14
-- @from       1.0.13
-- @summary   移除“默认展开内容”配置，问答正文与回答始终默认展开
-- @verify     config:open_content_enable=absent
-- @note       幂等，可安全重复执行
-- ============================================================================

DELETE FROM `dask_config` WHERE `name` = 'open_content_enable';
