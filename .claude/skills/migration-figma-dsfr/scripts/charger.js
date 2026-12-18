// À lancer une fois par fichier (1er appel) : range la table de correspondance et la liste des
// styles à jour dans le fichier (données de plugin partagées, invisibles), pour que les autres
// scripts n'aient pas à les recoller. Relancer après toute modification des deux JSON.
figma.root.setSharedPluginData("jvamigr", "ok", JSON.stringify(__OK8__));
figma.root.setSharedPluginData("jvamigr", "map", JSON.stringify(__MAP__));
return {ok: JSON.parse(figma.root.getSharedPluginData("jvamigr", "ok")).length, map: Object.keys(JSON.parse(figma.root.getSharedPluginData("jvamigr", "map"))).length};
