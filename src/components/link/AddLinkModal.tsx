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
  Chip,
  Alert,
  CircularProgress,
  Autocomplete,
} from "@mui/material";
import { Close, Link as LinkIcon, Preview } from "@mui/icons-material";
import { observer } from "mobx-react-lite";
import { useStore } from "../../hooks/useStore";
import "./AddLinkModal.scss";

interface AddLinkModalProps {
  open: boolean;
  onClose: () => void;
  folderId?: string;
}

const AddLinkModal: React.FC<AddLinkModalProps> = observer(
  ({ open, onClose, folderId }) => {
    const { linkStore, folderStore } = useStore();
    const [formData, setFormData] = useState({
      url: "",
      title: "",
      description: "",
      tags: [] as string[],
    });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [previewData, setPreviewData] = useState<any>(null);

    const handleClose = () => {
      setFormData({
        url: "",
        title: "",
        description: "",
        tags: [],
      });
      setError("");
      setPreviewData(null);
      onClose();
    };

    const handleInputChange =
      (field: string) => (event: React.ChangeEvent<HTMLInputElement>) => {
        setFormData((prev) => ({
          ...prev,
          [field]: event.target.value,
        }));

        if (field === "url" && event.target.value) {
          // Auto-fetch preview data when URL is entered
          fetchPreviewData(event.target.value);
        }
      };

    const fetchPreviewData = async (url: string) => {
      try {
        // This would typically call an API to fetch link preview
        // For now, we'll simulate it
        const title = extractTitleFromUrl(url);
        setPreviewData({
          title,
          description: "Link preview description would appear here",
          thumbnail: null,
        });
        setFormData((prev) => ({
          ...prev,
          title: title,
        }));
      } catch (error) {
        console.error("Failed to fetch preview:", error);
      }
    };

    const extractTitleFromUrl = (url: string): string => {
      try {
        const domain = new URL(url).hostname;
        return domain.replace("www.", "");
      } catch {
        return "Untitled Link";
      }
    };

    const handleSubmit = async (event: React.FormEvent) => {
      event.preventDefault();

      if (!formData.url.trim()) {
        setError("URL is required");
        return;
      }

      if (!folderId) {
        setError("Please select a folder first");
        return;
      }

      setIsLoading(true);
      setError("");

      try {
        await linkStore.addLink(
          formData.url.trim(),
          folderId,
          formData.description.trim() || undefined,
          formData.tags.length > 0 ? formData.tags : undefined
        );
        handleClose();
      } catch (error) {
        setError((error as Error).message || "Failed to add link");
      } finally {
        setIsLoading(false);
      }
    };

    const getCurrentFolderName = () => {
      if (!folderId) return null;
      const folder = folderStore.folders.find((f) => f.id === folderId);
      return folder?.name || "Unknown Folder";
    };

    const availableTags = [
      "Important",
      "Work",
      "Personal",
      "Tutorial",
      "Documentation",
      "News",
      "Research",
      "Bookmark",
    ];

    return (
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="md"
        fullWidth
        className="add-link-modal"
      >
        <DialogTitle className="modal-header">
          <Box className="header-content">
            <LinkIcon className="header-icon" />
            <Typography variant="h6" className="header-title">
              Add New Link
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
            {getCurrentFolderName() && (
              <Box className="folder-info">
                <Typography variant="body2" className="folder-label">
                  Adding to folder:
                </Typography>
                <Typography variant="body1" className="folder-name">
                  {getCurrentFolderName()}
                </Typography>
              </Box>
            )}

            {error && (
              <Alert severity="error" className="error-alert">
                {error}
              </Alert>
            )}

            <TextField
              fullWidth
              label="URL"
              value={formData.url}
              onChange={handleInputChange("url")}
              margin="normal"
              required
              autoFocus
              disabled={isLoading}
              placeholder="https://example.com"
              helperText="Enter the URL you want to save"
              InputProps={{
                startAdornment: (
                  <LinkIcon sx={{ color: "text.secondary", mr: 1 }} />
                ),
              }}
            />

            {previewData && (
              <Box className="preview-section">
                <Typography variant="subtitle2" className="preview-title">
                  <Preview sx={{ mr: 1 }} />
                  Preview
                </Typography>
                <Box className="preview-card">
                  <Typography variant="body2" className="preview-text">
                    {previewData.description}
                  </Typography>
                </Box>
              </Box>
            )}

            <TextField
              fullWidth
              label="Title"
              value={formData.title}
              onChange={handleInputChange("title")}
              margin="normal"
              disabled={isLoading}
              placeholder="Custom title for this link"
              helperText="Optional: Override the auto-detected title"
            />

            <TextField
              fullWidth
              label="Description"
              value={formData.description}
              onChange={handleInputChange("description")}
              margin="normal"
              multiline
              rows={3}
              disabled={isLoading}
              placeholder="Add your own description or notes..."
              helperText="Optional: Add your own description or notes"
            />

            <Autocomplete
              multiple
              freeSolo
              options={availableTags}
              value={formData.tags}
              onChange={(event, newValue) => {
                setFormData((prev) => ({
                  ...prev,
                  tags: newValue,
                }));
              }}
              renderTags={(value, getTagProps) =>
                value.map((option, index) => (
                  <Chip
                    variant="outlined"
                    label={option}
                    size="small"
                    {...getTagProps({ index })}
                    key={option}
                  />
                ))
              }
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Tags"
                  margin="normal"
                  placeholder="Add tags to organize your link"
                  helperText="Optional: Add tags to help organize and find this link later"
                  disabled={isLoading}
                />
              )}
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
              // disabled={isLoading || !formData.url.trim() || !folderId}
              className="add-button"
              startIcon={
                isLoading ? <CircularProgress size={20} /> : <LinkIcon />
              }
            >
              {isLoading ? "Adding..." : "Add Link"}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    );
  }
);

export default AddLinkModal;
