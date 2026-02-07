import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { TenantsService } from './tenants/tenants.service';
import { UsersService } from './users/users.service';
import { SubscriptionsService } from './subscriptions/subscriptions.service';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const tenants = app.get(TenantsService);
  const users = app.get(UsersService);
  const subscriptions = app.get(SubscriptionsService);

  const tenant = await tenants.create({ name: 'Acme Corp', slug: 'acme', ownerEmail: 'admin@acme.co' });

  const superAdmin = await users.create({
    email: 'super@platform.local',
    password: 'ChangeMe123!',
    fullName: 'Super Admin'
  });
  superAdmin.isSuperAdmin = true;
  superAdmin.emailVerified = true;
  await superAdmin.save();

  const tenantAdmin = await users.create({
    email: 'admin@acme.co',
    password: 'ChangeMe123!',
    fullName: 'Acme Admin',
    tenantId: tenant.id
  });
  tenantAdmin.emailVerified = true;
  await tenantAdmin.save();

  const plan = await subscriptions.createPlan({
    name: 'All Modules',
    interval: 'monthly',
    price: 199,
    modules: ['hr', 'accounting', 'booking']
  });

  await subscriptions.assignPlan(tenant.id, plan.id);

  // eslint-disable-next-line no-console
  console.log('Seed complete');
  await app.close();
}

bootstrap();
