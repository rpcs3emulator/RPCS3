# RPCS3 Emulator (`v0.0.42`)

Open-source PlayStation 3 emulator and debugger implementing Cell Broadband Engine PPU/SPU LLVM recompilation and Vulkan RSX graphics translation.

<p align="center">
<img width="200" height="200" alt="images1" src="https://github.com/user-attachments/assets/a92f9324-e0f7-4683-8fb8-39d68a14bffb" />
<img width="739" height="415" alt="images2" src="https://github.com/user-attachments/assets/c7d6fec7-2d15-4599-9281-a488c9e37ee1" />

</p>

## Architecture Overview

- **PPU & SPU LLVM** — Ahead-of-time and JIT recompilation for Cell vector workloads with multi-threaded SPU scheduling.
- **RSX Vulkan Backend** — Asynchronous pipeline compilation, persistent shader caches, and anisotropic mipmap filtering.
- **System Firmware** — Installs official user-supplied `PS3UPDAT.PUP` packages into `dev_flash`.
<img width="738" height="414" alt="images3" src="https://github.com/user-attachments/assets/774a07ec-a1df-48d7-baa6-de7455acb9c2" />

## Setup Steps

1. Unpack `RPCS3-Setup.zip` to a local drive with sufficient free space for LLVM/Vulkan caches.
2. Install your own official `PS3UPDAT.PUP` firmware via **File → Install Firmware**.
3. Run the TypeScript preflight helper to inspect firmware and cache directories:

```bash
npx tsx src/fw_audit.ts ./dev_flash
```

<table>
  <tr>
   <img width="723" height="423" alt="images4" src="https://github.com/user-attachments/assets/1795be05-a73e-4ca0-99a6-459eb4124a51" />

  </tr>
</table>

Default RSX shader cache settings are documented in `configs/rsx_cache.json`.

<p align="center">
<img width="632" height="316" alt="images5" src="https://github.com/user-attachments/assets/3a8a1b55-9df8-4442-b6ba-ca457be9f59c" />

