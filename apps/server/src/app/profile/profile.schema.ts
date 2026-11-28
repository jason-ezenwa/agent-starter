import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import type { ProfileAnswers } from '@agent-app/contracts';
import { HydratedDocument, Schema as MongooseSchema, Types } from 'mongoose';

// One per user; having one is what lets a user past onboarding.
@Schema({ timestamps: true, collection: 'profiles', minimize: false })
export class Profile {
  @Prop({ required: true, type: Types.ObjectId, ref: 'User' })
  user: Types.ObjectId;

  // Keyed by PROFILE_FIELDS, validated against them before saving.
  @Prop({ required: true, type: MongooseSchema.Types.Mixed })
  answers: ProfileAnswers;

  createdAt: Date;
  updatedAt: Date;
}

export type ProfileDocument = HydratedDocument<Profile>;
export const ProfileSchema = SchemaFactory.createForClass(Profile);
