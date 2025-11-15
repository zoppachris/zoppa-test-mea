export interface UserInfo {
  user_id: number;
  name: string;
  email: string;
  email_verified: 0;
  phone: string;
  city: string;
  bank_name: string;
  account_number: string;
  profile_picture: string;
  blocked_forum_discussion: number;
  created_at: {
    Time: string;
    Valid: boolean;
  };
}
