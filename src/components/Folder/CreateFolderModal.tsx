import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Typography,
  IconButton,
} from "@mui/material";
import { Close, Folder } from "@mui/icons-material";
import { observer } from "mobx-react-lite";
import { useStore } from "../../hooks/useStore";
import "./CreateFolderModal.scss";

interface CreateFolderModalProps {
  open: boolean;
  onClose: () => void;
  parentFolderId?: string | null;
}

const CreateFolderModal: React.FC<CreateFolderModalProps> = observer(
  ({ open, onClose, parentFolderId }) => {
    const { folderStore } = useStore();
    const [folderName, setFolderName] = useState("");
    const [description, setDescription] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const handleClose = () => {
      setFolderName("");
      setDescription("");
      setError("");
      onClose();
    };

    const handleSubmit = async (event: React.FormEvent) => {
      event.preventDefault();

      if (!folderName.trim()) {
        setError("Folder name is required");
        return;
      }

      setIsLoading(true);
      setError("");

      try {
        await folderStore.createFolder(
          folderName.trim(),
          parentFolderId || undefined
        );
        handleClose();
      } catch (error) {
        setError((error as Error).message || "Failed to create folder");
      } finally {
        setIsLoading(false);
      }
    };

    const getParentFolderName = () => {
      if (!parentFolderId) return null;
      const parentFolder = folderStore.folders.find(
        (f) => f.id === parentFolderId
      );
      return parentFolder?.name || "Unknown";
    };

    return (
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="sm"
        fullWidth
        className="create-folder-modal"
      >
        <DialogTitle className="modal-header">
          <Box className="header-content">
            <Folder className="header-icon" />
            <Typography variant="h6" className="header-title">
              Create New Folder
            </Typography>
          </Box>
          <IconButton
            aria-label="close"
            onClick={handleClose}
            className="close-button"
            size="small"
          >
            <Close />
          </IconButton>
        </DialogTitle>

        <form onSubmit={handleSubmit}>
          <DialogContent className="modal-content">
            {getParentFolderName() && (
              <Box className="parent-folder-info">
                <Typography variant="body2" className="parent-label">
                  Creating folder inside:
                </Typography>
                <Typography variant="body1" className="parent-name">
                  {getParentFolderName()}
                </Typography>
              </Box>
            )}

            {error && (
              <Box className="error-message">
                <Typography variant="body2" color="error">
                  {error}
                </Typography>
              </Box>
            )}

            <TextField
              fullWidth
              label="Folder Name"
              value={folderName}
              onChange={(e) => setFolderName(e.target.value)}
              margin="normal"
              required
              autoFocus
              disabled={isLoading}
              placeholder="e.g., Interview Preparation"
              helperText="Choose a descriptive name for your folder"
            />

            <TextField
              fullWidth
              label="Description (Optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              margin="normal"
              multiline
              rows={3}
              disabled={isLoading}
              placeholder="Brief description of what this folder contains..."
              helperText="Optional description to help you remember the folder's purpose"
            />
          </DialogContent>

          <DialogActions className="modal-actions">
            <Button
              onClick={handleClose}
              disabled={isLoading}
              className="cancel-button"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              disabled={isLoading || !folderName.trim()}
              className="create-button"
              startIcon={<Folder />}
            >
              {isLoading ? "Creating..." : "Create Folder"}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    );
  }
);

export default CreateFolderModal;
