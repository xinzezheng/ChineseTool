// 本地客户端识别与 FileSystemHandle 持久化工具库
// 实现纯本地零上传：利用 IndexedDB 持久化 FileSystemDirectoryHandle / 记录上次本地路径

const DB_NAME = 'EnglishResourceLocalFS_DB';
const DB_VERSION = 1;
const STORE_NAME = 'handles';
const HANDLE_KEY = 'last_directory_handle';
const DEVICE_ID_KEY = 'english_client_device_profile_v1';

export interface DeviceProfile {
  deviceId: string;
  deviceModel: string;
  osName: string;
  browserName: string;
  displayInfo: string;
}

// 1. 获取/生成当前终端设备的型号与编号识别
export function getClientDeviceProfile(): DeviceProfile {
  try {
    const cached = localStorage.getItem(DEVICE_ID_KEY);
    if (cached) {
      return JSON.parse(cached);
    }
  } catch {
    // ignore
  }

  const ua = navigator.userAgent;
  let osName = '未知系统';
  if (/windows nt 10/i.test(ua)) osName = 'Windows 10/11';
  else if (/windows nt/i.test(ua)) osName = 'Windows PC';
  else if (/macintosh|mac os x/i.test(ua)) osName = 'macOS';
  else if (/android/i.test(ua)) osName = 'Android 移动端';
  else if (/iphone|ipad|ipod/i.test(ua)) osName = 'iOS 设备';
  else if (/linux/i.test(ua)) osName = 'Linux';

  let browserName = 'Web 浏览器';
  if (/edg\//i.test(ua)) browserName = 'Edge';
  else if (/chrome\//i.test(ua)) browserName = 'Chrome';
  else if (/safari\//i.test(ua) && !/chrome/i.test(ua)) browserName = 'Safari';
  else if (/firefox\//i.test(ua)) browserName = 'Firefox';

  const cores = navigator.hardwareConcurrency ? `${navigator.hardwareConcurrency}核` : '';
  const displayInfo = `${window.screen?.width || 0}×${window.screen?.height || 0}`;
  
  // 生成短哈希编号
  const seed = `${ua}-${displayInfo}-${cores}`;
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash << 5) - hash + seed.charCodeAt(i);
    hash |= 0;
  }
  const hex = Math.abs(hash).toString(16).toUpperCase().padStart(6, '0').slice(0, 6);
  const deviceId = `DEV-${hex}`;
  const deviceModel = `${osName} (${browserName}${cores ? ` / ${cores}` : ''})`;

  const profile: DeviceProfile = {
    deviceId,
    deviceModel,
    osName,
    browserName,
    displayInfo,
  };

  try {
    localStorage.setItem(DEVICE_ID_KEY, JSON.stringify(profile));
  } catch {
    // ignore
  }

  return profile;
}

// 2. 打开 IndexedDB 数据库
function openHandleDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      return reject(new Error('浏览器不支持 IndexedDB'));
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = (e) => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

// 3. 将 FileSystemDirectoryHandle 存储到 IndexedDB
export async function saveLastDirectoryHandle(handle: FileSystemDirectoryHandle): Promise<void> {
  try {
    const db = await openHandleDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(handle, HANDLE_KEY);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    console.warn('存储 DirectoryHandle 失败:', err);
  }
}

// 4. 从 IndexedDB 中读取上一次的 FileSystemDirectoryHandle
export async function getLastDirectoryHandle(): Promise<FileSystemDirectoryHandle | null> {
  try {
    const db = await openHandleDB();
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(HANDLE_KEY);
      req.onsuccess = () => {
        if (req.result) {
          resolve(req.result as FileSystemDirectoryHandle);
        } else {
          resolve(null);
        }
      };
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

// 5. 校验或请求 Handle 权限
export async function verifyHandlePermission(
  handle: FileSystemDirectoryHandle,
  requestIfNeeded = false
): Promise<boolean> {
  try {
    // @ts-ignore
    const status = await handle.queryPermission({ mode: 'read' });
    if (status === 'granted') {
      return true;
    }
    if (requestIfNeeded) {
      // @ts-ignore
      const newStatus = await handle.requestPermission({ mode: 'read' });
      return newStatus === 'granted';
    }
    return false;
  } catch (err) {
    console.warn('权限检查异常:', err);
    return false;
  }
}

// 6. 清理保存的 Handle
export async function clearLastDirectoryHandle(): Promise<void> {
  try {
    const db = await openHandleDB();
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.delete(HANDLE_KEY);
      req.onsuccess = () => resolve();
      req.onerror = () => resolve();
    });
  } catch {
    // ignore
  }
}
