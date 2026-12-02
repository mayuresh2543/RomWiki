# Installation — Redmi Note 12 5G / POCO X5 5G <Badge type="info" text="stone" />

## Before You Begin

::: warning Data Erasure
Backup **all important data** to an external source before proceeding. A clean flash will completely erase your internal storage.
:::

- A **clean flash** is mandatory if you're switching from another ROM or stock MIUI/HyperOS.
- You **must be on the latest firmware** available for your device and region. Flash it manually if needed before proceeding.
- **Recommended Recovery:** Use **AOSP recovery**.

::: info Recovery Navigation
Inside AOSP recovery, use the **Volume Up/Down** buttons to navigate through options and the **Power Button** to select/confirm.
:::

### Prerequisite: Install Android Platform Tools

Run the command below for your operating system before following the instructions (or download directly from [Android SDK Platform-Tools](https://developer.android.com/tools/releases/platform-tools)):

::: code-group

```sh [Windows]
winget install -e --id Google.PlatformTools
```

```sh [macOS]
brew install android-platform-tools
```

```sh [Linux]
sudo apt install android-sdk-platform-tools
```

:::

---

## Clean Flash (Recommended for First-Time Install)

1. **Boot into Fastboot mode**
   - Power off your device and hold `Volume Down` + `Power`
   - **OR** run:
     ```sh
     adb reboot bootloader
     ```

2. **Flash the recovery image**
   ```sh
   fastboot flash boot boot.img
   ```

3. **Reboot into Recovery**
   ```sh
   fastboot reboot recovery
   ```

4. **Format data**
   - In recovery: `Factory Reset > Format Data`

5. **Connect the phone to your PC**

6. **Sideload the ROM**
   - In recovery: `Apply update > Apply from ADB`
   - On your PC, run:
     ```sh
     adb sideload rom_file.zip
     ```

7. **(Optional)** When prompted after sideloading, choose **Yes** to reboot to recovery again if you want to flash:
   - [Google Apps](/gapps) (for Vanilla builds like LineageOS; skip on YAAP)
   - Magisk
   - Any other additional `.zip`

8. **Format data again** if you flashed anything in Step 7 (not required if only flashing GApps right after the ROM).

9. If you're not flashing anything else, choose **No** when prompted.

10. **Reboot to system** (`Reboot system now`).
    *(Note: First boot may take several minutes.)*

---

## ROM Update / Dirty Flash (For Updating Same ROM)

All ROM builds support OTA updates. You can update your ROM using one of the following methods:

### Option 1: OTA Update

1. Go to `Settings > System > Updater`.
2. Download and install the new build.
3. Tap **Reboot** when prompted.

### Option 2: Local Update (Via Updater App)

1. Place the new ROM `.zip` on your internal storage.
2. Open the **Updater app** (`Settings > System > Updater`).
3. Tap the **3-dot menu > Local Update**.
4. Select the ROM `.zip` and confirm.
5. The update will install seamlessly in the background.
6. Tap **Reboot** when the installation completes.

### Option 3: Manual Dirty Flash (ADB Sideload)

1. **Boot into Recovery** (hold `Volume Up` + `Power`, or run `adb reboot recovery`).
2. In recovery: `Apply update > Apply from ADB`.
3. On your PC, sideload the ROM:
   ```sh
   adb sideload rom_file.zip
   ```
4. **(Optional)** Reboot back to recovery and sideload any additional zips you had earlier ([Google Apps](/gapps), Magisk, etc.).
5. **Reboot to system**.
