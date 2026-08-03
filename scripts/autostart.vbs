' MindQuest hidden launcher (auto-start task): runs the Node watchdog.
Set fso = CreateObject("Scripting.FileSystemObject")
Set shell = CreateObject("WScript.Shell")
projectDir = fso.GetParentFolderName(fso.GetParentFolderName(WScript.ScriptFullName))
shell.CurrentDirectory = projectDir
shell.Run "cmd /c node scripts/watchdog.mjs", 0, False
