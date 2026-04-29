import { Controller, Get, Param, UseGuards, Req } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../authentication/auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';

@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('me')
  async getMe(@Req() req) {
    return this.usersService.getMe(req.user.userId);
  }

  @Get(':id')
  @Roles('admin') // Only admin can see other users by ID as an example
  async findById(@Param('id') id: string) {
    return this.usersService.findById(id);
  }
}
