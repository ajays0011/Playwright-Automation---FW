/**
 * Logger Utility
 * ===============
 * Structured logging using Winston with console + file transports.
 * Provides timestamped, colorized output for debugging and CI analysis.
 */

import winston from 'winston';
import path from 'path';
import { envConfig } from './env-config';

const { combine, timestamp, printf, colorize, errors } = winston.format;

// Custom log format
const logFormat = printf(({ level, message, timestamp, stack }) => {
  const msg = stack || message;
  return `${timestamp} [${level}]: ${msg}`;
});

// Ensure logs directory exists
const logsDir = path.resolve(process.cwd(), 'logs');

/**
 * Winston Logger instance with:
 * - Console transport (colorized, all levels)
 * - Combined file transport (all logs)
 * - Error file transport (error-only)
 */
const logger = winston.createLogger({
  level: envConfig.logLevel,
  format: combine(
    errors({ stack: true }),
    timestamp({ format: 'YYYY-MM-DD HH:mm:ss.SSS' }),
    logFormat
  ),
  defaultMeta: { framework: 'playwright-automation' },
  transports: [
    // Console output with colors
    new winston.transports.Console({
      format: combine(
        colorize({ all: true }),
        timestamp({ format: 'HH:mm:ss.SSS' }),
        logFormat
      ),
    }),
    // Combined log file
    new winston.transports.File({
      filename: path.join(logsDir, 'combined.log'),
      maxsize: 5_242_880, // 5MB
      maxFiles: 5,
    }),
    // Error-only log file
    new winston.transports.File({
      filename: path.join(logsDir, 'error.log'),
      level: 'error',
      maxsize: 5_242_880,
      maxFiles: 3,
    }),
  ],
});

export { logger };
export default logger;
