import * as Network from 'expo-network';
import { useSettingsStore } from '../store/settingsStore';

export async function checkConnectivity() {
  try {
    const state = await Network.getNetworkStateAsync();
    const isOffline = !state.isConnected || !state.isInternetReachable;
    useSettingsStore.getState().setOffline(!!isOffline);
    return !isOffline;
  } catch {
    useSettingsStore.getState().setOffline(true);
    return false;
  }
}
