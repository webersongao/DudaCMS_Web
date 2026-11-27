-- ============================================================================
-- @version    1.0.21
-- @from       1.0.20
-- @summary   邀请码缩短为 8 位，注册链接改用 invit 短参数
-- @verify     column:invitation.invitation_code
-- @note       破坏性更新：已有 32 位邀请码截断为前 8 位，旧长链失效
-- ============================================================================

UPDATE `dask_invitation`
SET `invitation_code` = LEFT(`invitation_code`, 8)
WHERE CHAR_LENGTH(`invitation_code`) > 8;

ALTER TABLE `dask_invitation`
  MODIFY COLUMN `invitation_code` varchar(9) DEFAULT NULL COMMENT '短邀请码';
