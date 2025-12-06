import React, { useState } from "react";
import {
  Box,
  Typography,
  IconButton,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Chip,
  Tooltip,
} from "@mui/material";
import {
  Folder,
  FolderOpen,
  MoreVert,
  Edit,
  Delete,
  Add,
  Visibility,
} from "@mui/icons-material";
import { observer } from "mobx-react-lite";
import { useStore } from "../../hooks/useStore";
import { Folder as FolderType } from "../../types/models";
import "./FolderItem.scss";

interface FolderItemProps {
  folder: FolderType;
  isSelected: boolean;
  onSelect: (folderId: string) => void;
  onEdit?: (folder: FolderType) => void;
  onDelete?: (folderId: string) => void;
  onCreateSubfolder?: (parentFolderId: string) => void;
  level?: number;
}

const FolderItem: React.FC<FolderItemProps> = observer(
  ({
    folder,
    isSelected,
    onSelect,
    onEdit,
    onDelete,
    onCreateSubfolder,
    level = 0,
  }) => {
    const { folderStore } = useStore();
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [isExpanded, setIsExpanded] = useState(false);
    const open = Boolean(anchorEl);

    const handleClick = (event: React.MouseEvent<HTMLElement>) => {
      setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
      setAnchorEl(null);
    };

    const handleSelect = () => {
      onSelect(folder.id);
    };

    const handleEdit = () => {
      onEdit?.(folder);
      handleClose();
    };

    const handleDelete = () => {
      onDelete?.(folder.id);
      handleClose();
    };

    const handleCreateSubfolder = () => {
      onCreateSubfolder?.(folder.id);
      handleClose();
    };

    const toggleExpanded = (event: React.MouseEvent) => {
      event.stopPropagation();
      setIsExpanded(!isExpanded);
    };

    const getFolderIcon = () => {
      return isSelected ? <FolderOpen /> : <Folder />;
    };

    const getChildCount = () => {
      return folder.children?.length || 0;
    };

    return (
      <>
        <Box
          className={`folder-item ${isSelected ? "selected" : ""}`}
          style={{ paddingLeft: `${level * 20 + 8}px` }}
          onClick={handleSelect}
        >
          <Box className="folder-content">
            <Box className="folder-main">
              {folder.children && folder.children.length > 0 && (
                <IconButton
                  size="small"
                  onClick={toggleExpanded}
                  className="expand-button"
                >
                  <Typography variant="body2">
                    {isExpanded ? "▼" : "▶"}
                  </Typography>
                </IconButton>
              )}

              <Box className="folder-icon">{getFolderIcon()}</Box>

              <Box className="folder-info">
                <Typography variant="body2" className="folder-name">
                  {folder.name}
                </Typography>
                {folder.description && (
                  <Typography variant="caption" className="folder-description">
                    {folder.description}
                  </Typography>
                )}
              </Box>
            </Box>

            <Box className="folder-actions">
              {getChildCount() > 0 && (
                <Chip
                  label={getChildCount()}
                  size="small"
                  className="child-count-chip"
                />
              )}

              <Tooltip title="More options">
                <IconButton
                  size="small"
                  onClick={handleClick}
                  className="more-button"
                >
                  <MoreVert />
                </IconButton>
              </Tooltip>
            </Box>
          </Box>
        </Box>

        {/* Context Menu */}
        <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          anchorOrigin={{
            vertical: "bottom",
            horizontal: "right",
          }}
          transformOrigin={{
            vertical: "top",
            horizontal: "right",
          }}
        >
          <MenuItem onClick={handleEdit}>
            <ListItemIcon>
              <Edit fontSize="small" />
            </ListItemIcon>
            <ListItemText>Edit Folder</ListItemText>
          </MenuItem>

          <MenuItem onClick={handleCreateSubfolder}>
            <ListItemIcon>
              <Add fontSize="small" />
            </ListItemIcon>
            <ListItemText>Create Subfolder</ListItemText>
          </MenuItem>

          <MenuItem onClick={handleDelete} sx={{ color: "error.main" }}>
            <ListItemIcon>
              <Delete fontSize="small" color="error" />
            </ListItemIcon>
            <ListItemText>Delete Folder</ListItemText>
          </MenuItem>
        </Menu>

        {/* Nested folders */}
        {isExpanded && folder.children && folder.children.length > 0 && (
          <Box className="nested-folders">
            {folder.children.map((childFolder) => (
              <FolderItem
                key={childFolder.id}
                folder={childFolder}
                isSelected={isSelected}
                onSelect={onSelect}
                onEdit={onEdit}
                onDelete={onDelete}
                onCreateSubfolder={onCreateSubfolder}
                level={level + 1}
              />
            ))}
          </Box>
        )}
      </>
    );
  }
);

export default FolderItem;
