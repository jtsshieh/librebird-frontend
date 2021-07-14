import { useContext } from 'react';
import { DashboardContext } from '../../components/Dashboard/DashboardProvider';

export function useUser() {
	return useContext(DashboardContext);
}
