import { ConflictException, Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { isDuplicateKeyError } from '../../lib/mongo-errors/mongo-errors';
import type { CreateProfileDto } from './dto/create-profile.dto';
import { ProfileGateService } from './profile-gate.service';
import { Profile, ProfileDocument } from './profile.schema';

@Injectable()
export class ProfileService {
  private readonly logger = new Logger(ProfileService.name);

  constructor(
    @InjectModel(Profile.name)
    private readonly profileModel: Model<ProfileDocument>,
    private readonly profileGateService: ProfileGateService,
  ) {}

  async findByUserId(userId: string): Promise<ProfileDocument | null> {
    return this.profileModel.findOne({ user: new Types.ObjectId(userId) });
  }

  // Finishes onboarding.
  async create(
    userId: string,
    dto: CreateProfileDto,
  ): Promise<ProfileDocument> {
    if (await this.profileGateService.existsForUser(userId)) {
      throw new ConflictException('Profile already exists');
    }

    const profile = new Profile();
    profile.user = new Types.ObjectId(userId);
    profile.answers = dto.answers;

    try {
      const saved = await new this.profileModel(profile).save();
      this.logger.log('Profile created', { userId, profileId: saved.id });

      return saved;
    } catch (error) {
      // A concurrent submit won the insert.
      if (isDuplicateKeyError(error)) {
        throw new ConflictException('Profile already exists');
      }

      throw error;
    }
  }
}
