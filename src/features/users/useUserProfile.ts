import { useQuery } from "@tanstack/react-query";
import { userService } from "./userService";

export const useUserProfile = (userId: string) => {
  return useQuery({
    queryKey: ["user", userId],
    queryFn: () => userService.getProfile(userId),
    enabled: !!userId,
  });
};

export const useTopUsers = () => {
  return useQuery({
    queryKey: ["topUsers"],
    queryFn: () => userService.getTopUsers(),
  });
};
