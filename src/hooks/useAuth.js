import { useSelector } from 'react-redux';
import { USER_ROLES } from '../utils/constants';

export const useAuth = () => {
  const { user, isAuthenticated } = useSelector(state => state.auth);

  const isAdmin = user?.role === USER_ROLES.SUPER_ADMIN;
  const isModerator = user?.role === USER_ROLES.MODERATOR;
  const isVolunteer = user?.role === USER_ROLES.VOLUNTEER;
  const isUser = user?.role === USER_ROLES.USER;
  
  const hasPermission = (requiredRoles) => {
    if (!user) return false;
    if (Array.isArray(requiredRoles)) {
      return requiredRoles.includes(user.role);
    }
    return user.role === requiredRoles;
  };

  const canManagePets = isAdmin || isModerator;
  const canEditProducts = isAdmin || isModerator;
  const canManageUsers = isAdmin;
  const canManageRequests = isAdmin || isModerator;
  const canViewDashboard = isAdmin || isModerator || isVolunteer;
  const canViewReports = isAdmin;

  return {
    user,
    isAuthenticated,
    isAdmin,
    isModerator,
    isVolunteer,
    isUser,
    hasPermission,
    canManagePets,
    canEditProducts,
    canManageUsers,
    canManageRequests,
    canViewDashboard,
    canViewReports,
  };
};

export default useAuth;