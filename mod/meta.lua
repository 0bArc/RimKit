local meta = require("host.metadata")
meta.name = "RimKit"
meta.author = "Team Stratware.win"
meta.package_id = "stratware.rimkit"
meta.version = "1.6"
-- One folder per game version: 1.6/Assemblies is built for net48 (Harmony 2), 1.7/Assemblies for net10.0 (Harmony 3).
-- Defs and Languages that work on both live in Common/. rimkit mod sync writes LoadFolders.xml and supportedVersions from this.
meta.version_folders = {
  ["1.6"] = { "Common", "1.6" },
  ["1.7"] = { "Common", "1.7" },
}
meta.description = "Thin C# host plus C++ Lua runtime for authoring RimWorld mods in Lua. Builtin pAuth authenticity gate. Load before Lua mods that depend on it. Requires Harmony."
meta.depends = {
  {
    id = "brrainz.harmony",
    name = "Harmony",
    steam = "steam://url/CommunityFilePage/2009463077",
    download = "https://github.com/pardeike/HarmonyRimWorld",
  },
}
meta.load_after = { "brrainz.harmony" }
return meta
