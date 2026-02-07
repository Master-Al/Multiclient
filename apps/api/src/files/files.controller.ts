import { Controller, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import fs from 'fs';
import { Tenant } from '../common/decorators/tenant.decorator';

const safeFileName = (original: string) => {
  const base = original.replace(/[^a-zA-Z0-9.-]/g, '_');
  return `${Date.now()}_${base}`;
};

@Controller('files')
export class FilesController {
  @Post('upload')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: (req, _file, cb) => {
          const tenantId = (req as any).tenant?.tenantId || 'public';
          const dir = `uploads/${tenantId}`;
          fs.mkdirSync(dir, { recursive: true });
          cb(null, dir);
        },
        filename: (_req, file, cb) => {
          cb(null, safeFileName(file.originalname));
        }
      }),
      limits: { fileSize: 10 * 1024 * 1024 },
      fileFilter: (_req, file, cb) => {
        const allowed = ['.pdf', '.png', '.jpg', '.jpeg', '.csv', '.xlsx'];
        const ext = extname(file.originalname).toLowerCase();
        cb(null, allowed.includes(ext));
      }
    })
  )
  async upload(@UploadedFile() file: Express.Multer.File, @Tenant() tenant: any) {
    return {
      tenantId: tenant.tenantId,
      filename: file.filename,
      path: file.path,
      size: file.size
    };
  }
}
