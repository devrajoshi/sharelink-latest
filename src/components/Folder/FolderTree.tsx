import React from "react";
import { Box, Typography } from "@mui/material";
import { observer } from "mobx-react-lite";
import { Folder as FolderType } from "../../types/models";
import FolderItem from "./FolderItem";
import "./FolderTree.scss";

interface FolderTreeProps {
  folders: FolderType[];
  onFolderSelect: (folderId: string | null) => void;
  currentFolderId: string | null;
}

const FolderTree: React.FC<FolderTreeProps> = observer(
  ({ folders, onFolderSelect, currentFolderId }) => {
    if (!folders || folders.length === 0) {
      return (
        <Box className="empty-folders">
          <Typography variant="body2" className="empty-text">
            No folders yet. Create your first folder to get started!
          </Typography>
        </Box>
      );
    }

    return (
      <Box className="folder-tree">
        {folders.map((folder) => (
          <FolderItem
            key={folder.id}
            folder={folder}
            isSelected={currentFolderId === folder.id}
            onSelect={(folderId) => onFolderSelect(folderId)}
            onEdit={(folder) => {
              // TODO: Implement edit functionality
              console.log("Edit folder:", folder);
            }}
            onDelete={(folderId) => {
              // TODO: Implement delete functionality with confirmation
              console.log("Delete folder:", folderId);
            }}
            onCreateSubfolder={(parentFolderId) => {
              // TODO: Implement create subfolder functionality
              console.log("Create subfolder in:", parentFolderId);
            }}
          />
        ))}
      </Box>
    );
  }
);

export default FolderTree;
