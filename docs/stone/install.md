# Installation — Redmi Note 12 5G / POCO X5 (`stone`)

## Before You Begin

::: warning Data Erasure
Backup **all important data** to an external source before proceeding. This process will completely erase your internal storage.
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

## Clean Flash

1. **Boot into Fastboot mode**
   - Power off your device and use the hardware button combo (Volume Down + Power)
   **OR**
   - Run:
     ```bash
     adb reboot bootloader
     ```

2. **Flash the boot image**
   ```bash
   fastboot flash boot boot.img
   ```

3. **Reboot into Recovery**
   ```bash
   fastboot reboot recovery
   ```

4. **Format data**
   - In recovery:
     `Factory Reset > Format Data`

5. **Connect the phone to your PC**

6. **Sideload the ROM**
   - In recovery:
     `Apply update > Apply from ADB`
   - On your PC, run:
     ```bash
     adb sideload rom_file.zip
     ```

7. **Reboot**
   - After sideloading completes, go back to the main menu and select `Reboot system now`.
