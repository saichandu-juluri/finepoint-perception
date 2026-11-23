# FinePoint Perception

Send a recording session from your Mac or Windows PC to the cloud, and watch all its cameras side by side.

## Watch how it works (1.5 minutes)


https://github.com/user-attachments/assets/fc08ee6a-7357-4ec4-957a-66a737660c9b


The video in full quality, and each step as its own short video: [videos](https://github.com/saichandu-juluri/finepoint-perception/releases/tag/video-2026-11-09).

## What you need

- A Mac with an Apple chip (M1 or newer) and macOS 14 or newer, or a PC with Windows 10 or 11, 64-bit (x64)
- About 3 GB of free disk space
- From the FinePoint team: the server address, your email and a password. The team's email has a link where you set the password.

## Install on a Mac

1. Open Terminal: in Finder, open **Applications**, then **Utilities**, then double-click **Terminal**.
2. Paste this line into Terminal and press Return:

   ```sh
   git clone https://github.com/saichandu-juluri/finepoint-perception.git ~/finepoint-perception && ~/finepoint-perception/install.command
   ```

   If the Mac asks to install the command line developer tools, click **Install**. When that is done, paste the line again.
   Warnings are normal. The first time takes a few minutes. Then the app opens in your browser.
3. From then on, click **FinePoint Perception** in Launchpad (Apps on newer Macs), or in the Applications folder of your
   home folder. The app opens in your browser.

## Install on Windows

1. Open PowerShell: click **Start**, type **PowerShell**, and click **Windows PowerShell**.
2. Paste this line into PowerShell (right-click, or press Ctrl+V) and press Enter:

   ```powershell
   irm -useb https://raw.githubusercontent.com/saichandu-juluri/finepoint-perception/main/install.ps1 | iex
   ```

   The first time takes a few minutes. Then the app opens in your browser.
3. From then on, click **FinePoint Perception** in the Start menu or on the desktop. The app opens in your browser.

## Record a session

1. Put a number on each camera, also the depth camera if you have one (1, 2, 3 and so on): it is the camera's name.
   Place each camera so that it sees the whole field, the area where the hands will work. Put the cameras wherever suits
   you, on the floor or on the table: what matters is what each one sees. Set each action camera to 1080p at 60 fps,
   with its sound on and image stabilisation off (on the AKASO EK7000: Resolution 1080P 60fps, Image Stabilization Off,
   Microphone On); the app lines up the videos by their sound.
2. Print the ChArUco board pattern (a black-and-white square pattern, like a QR code) from the last page of the
   [setup guide (PDF)](docs/FinePoint-Perception-Setup-Guide.pdf) at Actual size (100%); the line under it must measure
   exactly 100 mm. Lay it in the middle of the work area, with a stopwatch beside it. Check that every camera sees the
   whole board and the stopwatch. Then take the board away.
3. Start recording on every camera.
4. Start the stopwatch, and show it with the board to every camera for about 30 seconds: lay the board in the middle
   and hold the stopwatch next to it. Then take the board away.
5. Do the session as normal. Do not move the cameras. If a camera moves, do step 4 again. If a camera may have to move,
   leave the board where every camera sees it from step 4 until step 6 instead of taking it away.
6. At the end, do step 4 again. Then stop recording on every camera.
7. Copy this session's videos, and no others, into one folder for the session, with one folder per camera inside,
   named after the camera's number.

The [setup guide (PDF)](docs/FinePoint-Perception-Setup-Guide.pdf) shows these steps and the ones below with pictures.

## Upload a session

1. Click **New project**.
2. Go to the recording folder, the one with one folder per camera inside. Click a folder name to open it, or **Up** to
   go back. On Windows, click a drive, such as **E:** for a USB drive or a memory card, to open it. If the Mac asks
   whether the app may open a folder or a drive, click **Allow**.
3. Under each camera's picture, pick its camera number: the number on that camera (a folder named after its number,
   such as Camera 1, comes with it picked). Leave the board numbers as they are.
4. Type a session name and click **Create the project**. The session's page opens.
5. The first time only: under **Upload to the cloud**, type the server address, your email and your password, and click
   **Sign in**.
6. Click **Upload**.

The bar shows how far the upload is and the time left. It is done when the page says
**Uploaded. Everything is in the cloud.**

You can close the browser at any time. **Pause** stops the upload, and **Resume** carries on where it stopped.
After a restart of the computer, click the app's icon and the upload carries on.

## Line up the cameras (optional)

The upload does not need this. On the session's page, click **Run** and wait until it ends. Then click
**Open multi-view**.

A video the app could not line up, for example one without sound, is listed under **To place by hand**. Move it until
it matches the others, click **Save**, then click **Rerun the clock**.

## If something goes wrong

- The page asks you to sign in again: sign in again under **Upload to the cloud**. If you see **Sign out**, click it
  first.
- Anything else: send the FinePoint team a screenshot.

## Update on a Mac

Paste this line into Terminal and press Return:

```sh
git -C ~/finepoint-perception pull && ~/finepoint-perception/install.command
```

## Update on Windows

Paste the install line into PowerShell again and press Enter:

```powershell
irm -useb https://raw.githubusercontent.com/saichandu-juluri/finepoint-perception/main/install.ps1 | iex
```

It stops the app if it runs, updates it, and opens it again. An upload carries on.

For developers: see [docs/DEVELOP.md](docs/DEVELOP.md).
