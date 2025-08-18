/** @format */

interface info {
  id: number;

  name: string;
  age: number;
  email: string;
}
interface AdminInfoList extends info {
  role: string;
  isActive: boolean;
}
export type { info, AdminInfoList };
