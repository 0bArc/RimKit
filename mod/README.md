# mod/

Shippable RimWorld package for RimKit. This folder is what `rimkit mod ship .` copies into your game `Mods` folder.

| Path | Role |
|------|------|
| `About/` | Generated `About.xml` from `meta.lua` |
| `LoadFolders.xml` | RimWorld 1.6 loads `Common/` + `1.6/`, 1.7 loads `Common/` + `1.7/` |
| `1.6/Assemblies/` `1.7/Assemblies/` | `RimLuaHost.dll`, built per game version |
| `Native/` | `rimlua_core.dll` |
| `Auth/` | `allowlist.json` binary pins |
| `Lua/` | Kit bootstrap scripts |
| `Common/Defs/` `Common/Languages/` | Kit defs and keyed strings (both game versions) |
| `meta.lua` | Mod identity |

Do not put `src/`, `tests/`, or `infrastructure/` in here. Those stay in the repo and are not shipped.
