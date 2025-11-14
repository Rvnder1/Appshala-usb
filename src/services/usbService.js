// import RNFS from 'react-native-fs';
// import { PermissionsAndroid, Platform, Alert } from 'react-native';

// /**
//  * Request basic storage permission (for video files)
//  */
// export const requestStoragePermission = async () => {
//   if (Platform.OS !== 'android') return true;

//   try {
//     const granted = await PermissionsAndroid.request(
//       PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
//       {
//         title: 'Storage Permission Required',
//         message: 'Appshala needs access to your storage to play videos from the USB drive.',
//         buttonPositive: 'OK',
//       }
//     );

//     const isGranted = granted === PermissionsAndroid.RESULTS.GRANTED;
//     if (isGranted) {
//       console.log('[Permission] ✅ READ_EXTERNAL_STORAGE granted');
//     } else {
//       console.log('[Permission] ❌ READ_EXTERNAL_STORAGE denied');
//       Alert.alert('Permission Denied', 'Storage permission is required to play videos.');
//     }
//     return isGranted;
//   } catch (err) {
//     console.error('[Permission] Request failed:', err);
//     return false;
//   }
// };

// /**
//  * Load the manifest from the app's internal assets.
//  */
// export const loadContentManifest = async () => {
//   console.log('[Manifest] ===== LOADING MANIFEST FROM ASSETS =====');
//   try {
//     // 'readFileAssets' reads from the android/app/src/main/assets/ folder
//     const manifestContent = await RNFS.readFileAssets('content_manifest.json', 'utf8');
//     const manifestData = JSON.parse(manifestContent);
    
//     console.log('[Manifest] ✅ Successfully loaded manifest from app assets.');
//     return manifestData;

//   } catch (err) {
//     console.error('[Manifest] ❌ Error loading manifest from assets:', err);
//     Alert.alert(
//       'Critical Error',
//       'Could not load the built-in curriculum manifest. The app may be corrupted. Please try reinstalling.'
//     );
//     return null;
//   }
// };

// /**
//  * Find the Adharshila folder on connected USB storage (for videos)
//  */
// export const findContentDirectory = async () => {
//   console.log('[USB] ===== STARTING USB SCAN FOR VIDEO FOLDER =====');
  
//   const hasPermission = await requestStoragePermission();
//   if (!hasPermission) {
//     console.log('[USB] ❌ No permission, cannot locate video folder.');
//     return null;
//   }

//   try {
//     console.log('[USB] Getting external storage directories...');
//     const externalDirs = await RNFS.getAllExternalFilesDirs();
//     console.log(`[USB] Found ${externalDirs.length} storage path(s):`, JSON.stringify(externalDirs));

//     for (const dir of externalDirs) {
//       if (!dir) continue;
      
//       const storageRoot = dir.split('/Android')[0];
//       const adharshilaPath = `${storageRoot}/Adharshila`;
      
//       const exists = await RNFS.exists(adharshilaPath);
//       if (exists) {
//         console.log(`[USB] ✅ FOUND Adharshila video folder at: ${adharshilaPath}`);
//         return adharshilaPath;
//       }
//     }

//     console.log('[USB] ❌ Adharshila video folder not found.');
//     Alert.alert(
//       'Video Content Not Found',
//       'Please ensure the USB drive is connected.',
//       [{ text: 'OK' }]
//     );
//     return null;

//   } catch (error) {
//     console.error('[USB] ❌ Error during scan:', error);
//     Alert.alert('Error', `An error occurred during the USB scan: ${error.message}`);
//     return null;
//   }
// };


// src/api/ContentService.js

import { NativeModules } from 'react-native';
// Import your bundled manifest JSON directly
import manifest from '../../assets/manifests/content_manifest.json';

const { UsbManager } = NativeModules;
let usbBaseUri = null;

/**
 * Gets and caches the base URI of the USB drive from your native module.
 */
async function getUsbBaseUri() {
  if (usbBaseUri) {
    return usbBaseUri;
  }
  try {
    const uri = await UsbManager.getUsbDirectoryUri();
    if (!uri) throw new Error("USB drive not found or permission denied.");
    usbBaseUri = uri;
    console.log("✅ USB Base URI established:", usbBaseUri);
    return usbBaseUri;
  } catch (error) {
    console.error("❌ Failed to get USB Base URI:", error);
    return null;
  }
}

/**
 * Constructs the full, content-provider URI for a given relative media path.
 */
function getAbsoluteMediaPath(relativePath) {
  if (!usbBaseUri || !relativePath) {
    return null;
  }
  return `${usbBaseUri}/ADHARSHILLA_CONTENT/${relativePath}`;
}

/**
 * Finds the correct Pitara items for a specific video using your manifest structure.
 */
function getPitaraItemsForVideo(weekId, dayId, videoIndex) {
  // 1. Find the correct week in the manifest array
  const weekData = manifest.find(w => w.week_id === weekId);
  if (!weekData || !weekData.jaadui_pitara_content) {
    return []; // No week data or no pitara content pool for this week
  }

  // 2. Find the correct day within that week
  const dayData = weekData.days.find(d => d.day_id === dayId);
  if (!dayData) {
    return [];
  }

  // 3. Get the specific video from the day's video array
  const videoData = dayData.videos[videoIndex];
  if (!videoData || !videoData.jaadui_pitara) {
    return []; // This specific video has no Pitara items
  }

  // 4. Get the array of Pitara content IDs from the video
  const pitaraIdsToShow = videoData.jaadui_pitara; // e.g., ["jp_w1_1", "jp_w1_2"]

  // 5. Filter the week's content pool to get the final items
  const items = weekData.jaadui_pitara_content.filter(item =>
    pitaraIdsToShow.includes(item.id)
  );

  // 6. Map the final items to include the full, absolute image URI
  const itemsWithUri = items.map(item => ({
    ...item,
    imageUri: getAbsoluteMediaPath(item.image_path),
  }));

  return itemsWithUri;
}


export const ContentService = {
  initialize: getUsbBaseUri,
  getPitaraItemsForVideo,
};
