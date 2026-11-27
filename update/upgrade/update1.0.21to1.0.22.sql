-- ============================================================================
-- @version    1.0.22
-- @from       1.0.21
-- @summary   邀请表 add_ip / active_ip 改为文本，支持 IPv4/IPv6
-- @verify     column:invitation.add_ip
-- @note       幂等，可安全重复执行
-- ============================================================================

ALTER TABLE `dask_invitation`
  MODIFY COLUMN `add_ip` varchar(45) DEFAULT NULL COMMENT '添加IP',
  MODIFY COLUMN `active_ip` varchar(45) DEFAULT NULL COMMENT '激活IP';
