# RimWorld 1.6 to 1.7 Modding Changes Report

Research summary for supporting both RimWorld 1.6 and 1.7 in one mod. Every confirmed fact includes a source URL from web search results; items not confirmed in public web sources are marked **unconfirmed**.

## 1. Official 1.7 Update Notes & Mod Updating Pages

- **Engine Migration (Unity to Waylith):** RimWorld 1.7 migrated from the Unity engine to Ludeon Studios' in-house **Waylith Engine** (built on the BRUTAL framework). Savegames are cross-compatible between 1.6 and 1.7, and most existing XML and basic C# mods work without code changes (though mods without `1.7` in `About.xml` show a yellow "potentially unsupported" warning).
  - Source: [Steam Official Announcement](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGRwk8FbuqzdPCfeV8Q01gl1OsPVS_J00TWcClOPGyWwEjpexxCLIgLN-iMWAfYuw_sGcAyZ1lYmuuyjxjoCDDBzmrxfvWgqJX21u_X4Cng84wnrh-9PTboI37LAbUUvIQ_DzcQ4gjdnM6wGWMxjPaHKc0XwtoJzTNH9rL5)
  - Source: [SteamDB Update Summary](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGuMR0cN6NA8YJdZPbvxxWnozOaL7nBAVoLXfuENzhF3gPl1ACqB5EFoBqaX8bc9vH3dGlPoYPV3FdwRznwhho_LtapeCCR_v5NMFjnshJ971MHzWidGrErvz55Jl7n6A==)
- **Hardware Requirement:** Waylith requires Vulkan 1.0/1.2 support; older PCs without Vulkan remain on 1.6.
  - Source: [Reddit / Steam 1.7 Notes](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEomtxHRnEMpGP0xn6dytyNnEnYGl5zZYrt4C_a96NwLJ5enW2RNZMkTfLwn1uTtFZtPsWzlnDK6kTG2MgpeiNVGZLY9EH864ai9V-6cmahOEMm5Y3ptOYbKP9PjA-V2nQ6CXMUx1nnKQH6BrXQTz3Gfq7pt7zdOeGaYe1CimWFxA4KWkznZhVVq-JBEwFcU_5bupZFhOQ9wA==)
- **Official RimWorld Wiki / Ludeon Forum 1.7 Mod-Updating Guide:** **Unconfirmed**: `site:rimworldwiki.com` returned no pages for `1.7` or `LoadFolders.xml`, and `site:ludeon.com/forums` did not return a direct Ludeon forum 1.7 mod-updating guide URL.

## 2. `Krafs.Rimworld.Ref` NuGet Package Versions

- **RimWorld 1.6:** Targets `net472`. Observed exact version string: `1.6.4871` (or wildcard `1.6.*`).
  - Source: [GitHub / NuGet Krafs.Rimworld.Ref 1.6](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFDzENpg-GMkNtW_BWBrPhzhY67F_Wb6Sy_SmFetD_Dd-bmoyzKEviwLtjJnNEetcZymUcPJ9GBFj5I-1Ly1PCam8GfAj-RBKrvuMlMvK0A48WTkd7v)
  - Source: [NuGet Krafs.Rimworld.Ref](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQH-Ed67Vvj7pEoPEINVtLk4nCkXaLjZapS8lMPvl9NHlj0_0qYGpU0Y39sjvFXcGOOk1EN-xAlhnBOy0L66TRoTgmKBhRVOZ1QdyXoAl98R6cfn326t5zJJ9v7GqwE5CgXXLao7ZwYO)
- **RimWorld 1.7:** Targets `net10.0`. Observed exact prerelease version strings: `1.7.4981-unstable` and `1.7.5014-unstable` (wildcard `1.7.*-*` includes prereleases). Whether a non-`-unstable` stable `1.7.x` NuGet version string is published is **unconfirmed**.
  - Source: [NuGet Krafs.Rimworld.Ref 1.7](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGQMXiDhZSe2yp-v24Ec_yMBjduyUVNBvmAh5IK-mMt3twV-iaF8-nLNSSSsio1KvU7QXy56BgtMJU1Hf4Wdy4f6uoqqS31nglBuQawiLaPZKn8w5DpzGHBYAM=)
  - Source: [GitHub Krafs.Rimworld.Ref 1.7 Notes](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHX6mnBdwSiEW9ysrMTCZw1ygglFtRynay-adxsrSAEpRpwy8LbolENvE-Z7M9aq0aIrgY9qsV2v6Yr8rLcSkzBsmvXbhYkv5_d84TBQe7fP_RWUv8a)
- **RimRef 1.7 Packaging Change:** Unlike 1.1 to 1.6, `Krafs.Rimworld.Ref` for 1.7 does not bundle .NET/mscorlib assemblies (standard .NET 10 APIs come from the .NET 10 SDK); custom Ludeon .NET additions (e.g., `WaylithClr`) are omitted from SDK reference assemblies and must be accessed via reflection or `[UnsafeAccessor]`.
  - Source: [GitHub Krafs.Rimworld.Ref](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQE6BOaNud7NXf2OQtO3dr9Uruuag4btHkwoTsB7wmX-KdMbox4WStmI5LzwAPOGd9jSPTQSEGqYIr6zEaJdxNa-KEOvD76TmETGbprIGobnMaAkSChPWuDx2GCrQn7Je7VAadjrFg==)

## 3. `Lib.Harmony` Version for RimWorld 1.7

- **Required Version:** RimWorld 1.7 requires **Harmony 3** (`Lib.Harmony` `3.0.*` on NuGet; `HarmonyRimWorld` mod v3.0.x+, e.g. `v3.0.4.0`, compiled for `.NET 10`). Harmony 2.x (such as `2.4.3` used in RimWorld 1.6) is incompatible with 1.7.
  - Source: [GitHub HarmonyRimWorld](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFjNTFAUAwSR_aN8wUNBXWgzTmYnyYbYc9LPIf7OOjRj0UYA9VGhUkv7tuqfhPT1kJTlCHH12LUMVjo2jwJBIjkTImmv_HZrmehcFrLD4cIvLUoFSZ9t14159cbeF-yTGA=)
  - Source: [GitHub Harmony 3.0.4](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGTSyOecCJpTfhjdy9XsGmlalsu4E1bxbMdpOBJMbLU8kn5TRjt4-i1aqy3hwJsjePkmd_TEm1oxtlkTOVxK6ypUITsv2zXByb64wOxFQd3P0GUS81fgicTVCrNntzf2D-kEPvGHpuuBPY1mI4HR0AoGUGNYeWoTv2SzcpkWA==)
  - Source: [NuGet Lib.Harmony](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEb_Aa0xymxkxR-2xQ20xqiROztoIxMVzI-euHSTF1IGe2JfdPicNPXaa7f7UwZvS9LwgeWiOu7qmmcYsVtTXgmE3Oj6syWyHwhfSe-VKdctPFtLGlpzum-ODvRRkgduGjN2pLT8YLeIBuPJFQmINstjilh)
- **Exact `Lib.Harmony` NuGet patch version string shipped inside `HarmonyRimWorld` 1.7:** **Unconfirmed** beyond `3.0.*` / `v3.0.4.0` mod release.

## 4. .NET / Engine Target Framework for 1.7

- **1.6 Target Framework:** `.NET Framework 4.7.2` (`net472`) on Unity/Mono.
- **1.7 Target Framework:** **`.NET 10` (`net10.0`)** on CoreCLR, running on the **Waylith Engine** (BRUTAL framework).
  - Source: [GitHub / Blax.at .NET 10 Migration](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFoCiyKpDeKDFMO1qvIJwwO81-iO1Kq9OHsj3qD9Vdt0ILEeBK8Bke_HSqIKngMd72flnL6C4pLePZdpfjdQXRdM3Ljz_aI6eUawL5sP4af8fem_-7JycxB9F_u_QHwkfiBJRZy22BAC98Oo0BjFTNuPxktRzcEA-aZKyVZq9eArRDsp9Sv_mh0nxQxAC56q-U_1HU4RTNdUeHNsi2p_6E9ZRRAVg==)
  - Source: [GitHub csproj net10.0](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQG3m91QV_cbEuM30AgOE45Z_tlBY7fst-hUujUNj-7Nkk5lzInlp53v8hCb2geXz-P964ZPx4-e8eSSMhx-c3rRFqECa-lpYW_qMd1-G6sWYhdooy7cE0MXzHOM1A7NvdHCjPULOEYhmWSfzPnaDoswqOdzZY9EVg3V4kIqz4I=)
- **Game Assemblies & `UnityStubs.dll`:** Native Unity/Mono binaries are removed. The game root contains `Assembly-CSharp.dll`, `Waylith.dll`, and `UnityStubs.dll` (a compatibility bridge mocking common `UnityEngine` types such as `UnityEngine.Rect`, `UnityEngine.Color`, `UnityEngine.Material`).
  - Source: [GitHub 1.7 References](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEc2ViLZ1F6kQbr6VTQg-7wmkc2nDnZI6jWwiBYa3fAB94hvoalh8DeeJmPK6k8dsOw0oYjRzCag9XVU1S2UAiwUkK-GH62YtFgJpHtGOosj01kp1sIxu61bO5cP-rxsme3knK34NbxM0uSQjeO9FZY2DpIy74qjYTG9r2StzaOTJNk8wNm6LyRDY63)
  - Source: [Steam Community UnityStubs](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFA7751eob84SnZwsMXduP2oeqV7G6MK5aXIpo1cSeDNetbl47sqyUhUoX1aUlX9_QHrbWdyU2TLgO7CRXD1RUJVt_VSVHJqmXdz-EgdgtNhfyJmkrsZc2rcgiN9vdf_whUAzqCSzmF8mDAhV6hAaJLxwa9hyRHzQ==)

## 5. Renamed or Removed Classes, Methods, Fields, and Defs

- **Vanilla Defs:** No sweeping removal or renaming of vanilla XML Defs; 1.6 and 1.7 saves are cross-compatible and most pure XML/content mods work without edits.
  - Source: [SteamDB 1.7 Compatibility](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGuMR0cN6NA8YJdZPbvxxWnozOaL7nBAVoLXfuENzhF3gPl1ACqB5EFoBqaX8bc9vH3dGlPoYPV3FdwRznwhho_LtapeCCR_v5NMFjnshJ971MHzWidGrErvz55Jl7n6A==)
- **Unity & Rendering APIs:** Native Unity engine assemblies are removed and replaced by `UnityStubs.dll` + `Waylith.dll`. Legacy immediate-mode/GPU calls such as `Graphics.DrawTexture`, direct GPU render-texture pixel reads, and deep Unity/Mono hooks (e.g., Prepatcher, custom UI rendering) can trigger stub warnings or require refactoring for Waylith.
  - Source: [Steam Community Stub Warnings](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGPtyuLSMs4tFPesOr_yiugBMsqP60g4Tr_VkJsuZ4a32O9D1NHdGa3tu25x8817Kft-wI3AXxkh5esBK3-WTKrj1iDCRJ2VO5HWNhyiWGL7dG2ocMtZUdvCzUM0R4qs49vv5B0zNmKPODEilV9RFobbRh8txASIQ==)
  - Source: [GitHub Rendering/DrawTexture](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFjKXNWxpPy3w9np3aFmS-WlBeBanBiB2k7geDxWZbEU3Yp_gDy_tW_QLIRjuJQp0Se2bKPOA6HyKOxxrbk8fcJ8wW0Pob4q-e6mdg-daE-S5WVDssKWb0G9tZVb8V9JqTT9l3VN02wNEwgFCQwnvnQueW6NT8cjNY0Dnu-1WTkfmYusVCX-w==)
- **Harmony 3 Breaking Changes:** Harmony 3 introduces changes to transpilers, `__args`, and stack frame utilities (e.g., `Harmony.GetMethodFromStackframe`).
  - Source: [NuGet Lib.Harmony 3](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEb_Aa0xymxkxR-2xQ20xqiROztoIxMVzI-euHSTF1IGe2JfdPicNPXaa7f7UwZvS9LwgeWiOu7qmmcYsVtTXgmE3Oj6syWyHwhfSe-VKdctPFtLGlpzum-ODvRRkgduGjN2pLT8YLeIBuPJFQmINstjilh)
- **Exhaustive `Assembly-CSharp` class/method/field diff (1.6 vs 1.7):** **Unconfirmed** from public web sources (not published as a complete list online; must be checked against local game DLLs if needed).

## 6. Shipping One Mod for Two Game Versions

- **`About/About.xml`:** Declare both versions inside `<supportedVersions>`:
  ```xml
  <supportedVersions>
    <li>1.6</li>
    <li>1.7</li>
  </supportedVersions>
  ```
  - Source: [Steam Community About.xml](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGIlfIZq75U6xjH2MHxXSvKe9pMep5yBSbUlSXT-NzcFZYOmUyiWs4nchONqEynD1eyUVA3QmxIM7xig2WEUPiy23Xuk0hcqnwtNmPJ_yEHF8qn-ZtmLnfDOdkgqn7wV-M7zmgVlu9UV6WCatIm1WhfKyziVdHFNiQBmpM7l28ncdpo)
- **`LoadFolders.xml` (mod root) with `Common` / `/` and per-version folders:** Use `<v1.6>` and `<v1.7>` blocks to load shared assets (`/` or `Common`) and version-specific folders (`1.6`, `1.7`, e.g. for separate `net472` and `net10.0` `Assemblies/`):
  ```xml
  <loadFolders>
    <v1.6>
      <li>/</li>
      <li>Common</li>
      <li>1.6</li>
    </v1.6>
    <v1.7>
      <li>/</li>
      <li>Common</li>
      <li>1.7</li>
    </v1.7>
  </loadFolders>
  ```
  - Source: [Steam Community LoadFolders.xml](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFe65-OIXtNBisFxZ64Ab6KpIj70cnZlmyncnoUE3sFcnSrR18Oodu7QoFYPagbSOjCoE8om0-ky6D65Jqce_SmgwecFynpdJQkXJvQbBOoHXizNyaHDIEbYsCy-HKLYbQ51z1zCv5Z16SyKuOM04dJ10cEAzZqE9P_Qw_H)
  - Source: [Steam Community LoadFolders.xml Common/IfModActive](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFwS3ZcsiQEDR4dmDRfPWtZRkGeY71SNohs81O1PrgboJpSIyCtzWg7pQvUccepS2NaUwmJ3aSEYCwDETe4z36W2uXha-GBS4ghR8YFzgJRbxFeUKX2tfzO4bLf6ZK6z8NZ40msi0ouNLNi_XmERLxs3oMVghAsdmBTKEtA)
