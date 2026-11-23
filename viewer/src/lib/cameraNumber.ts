// A camera's name in a project is the number on its body, cam1 to cam9. The name is also the camera's folder in the cloud
// (originals/cam1/, and originals/lens/cam1/ for its lens videos), so every video meets its own camera's lens and position.
export const NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9];
export const NAME = /^cam[1-9]$/;

// A folder named after its camera's number, such as "Camera 1", "camera_1", "cam1" or "1", gives that number; any other
// name gives null, and the person picks the number.
export const numberFromFolder = (folder: string): number | null => Number(/^(?:cam(?:era)?[\s_-]*)?([1-9])$/i.exec(folder.trim())?.[1]) || null;
