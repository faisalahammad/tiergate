import { IsBoolean, IsIn, IsOptional, ValidateIf } from 'class-validator';
import { LOG_RETENTION_DAY_OPTIONS, TIME_FORMAT_OPTIONS, type TimeFormat } from 'manifest-shared';

export class UpdateInstanceSettingsDto {
  @IsOptional()
  @IsBoolean()
  signupEnabled?: boolean;

  /** One of LOG_RETENTION_DAY_OPTIONS, or null to keep logs forever. */
  @IsOptional()
  @IsIn([...LOG_RETENTION_DAY_OPTIONS])
  logRetentionDays?: number | null;

  // Not @IsOptional: that would let `null` through to a NOT NULL column.
  @ValidateIf((_, value) => value !== undefined)
  @IsIn([...TIME_FORMAT_OPTIONS])
  timeFormat?: TimeFormat;
}
