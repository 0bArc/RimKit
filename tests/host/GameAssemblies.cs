using System;
using System.IO;
using System.Reflection;

namespace RimKit.Host.Tests
{
    // The host is compiled against RimWorld's assemblies, which are not copied next to the tests. Code that only needs a
    // type name to run (for example an "is this a Thing" check) loads them from the game folder on demand: the RimWorldDir
    // environment variable, else the RimWorldDir build property (set in an ignored Directory.Build.props.user). RimWorld 1.6 keeps
    // them in RimWorldWin64_Data/Managed, 1.7 in the install root. Harmony comes from the Lib.Harmony package next to the tests.
    internal static class GameAssemblies
    {
        private static bool installed;

        public static void Ensure()
        {
            if (installed) return;
            installed = true;
            string root = Environment.GetEnvironmentVariable("RimWorldDir");
            if (string.IsNullOrEmpty(root))
            {
                foreach (AssemblyMetadataAttribute m in typeof(GameAssemblies).Assembly.GetCustomAttributes<AssemblyMetadataAttribute>())
                    if (m.Key == "RimWorldDir") root = m.Value;
            }
            if (string.IsNullOrEmpty(root)) return;
            string[] folders = { Path.Combine(root, "RimWorldWin64_Data", "Managed"), root };
            AppDomain.CurrentDomain.AssemblyResolve += (s, e) =>
            {
                string name = new AssemblyName(e.Name).Name + ".dll";
                foreach (string folder in folders)
                {
                    string file = Path.Combine(folder, name);
                    if (File.Exists(file)) return Assembly.LoadFrom(file);
                }

                return null;
            };
        }
    }
}
