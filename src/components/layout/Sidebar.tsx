import React, { useEffect } from "react";
import {
  Box,
  Typography,
  TextField,
  InputAdornment,
  IconButton,
  Tooltip,
} from "@mui/material";
import { Search, Add, Folder } from "@mui/icons-material";
import { observer } from "mobx-react-lite";
import { useStore } from "../../hooks/useStore";
import FolderTree from "../Folder/FolderTree";
import CreateFolderModal from "../Folder/CreateFolderModal";
import "./Sidebar.scss";

const Sidebar: React.FC = observer(() => {
  const { uiStore, folderStore, linkStore } = useStore();
  const [createFolderOpen, setCreateFolderOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState("");

  useEffect(() => {
    // Load folders when sidebar opens
    if (uiStore.sidebarOpen) {
      folderStore.fetchFolders();
    }
  }, [uiStore.sidebarOpen, folderStore]);

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    const query = event.target.value;
    setSearchQuery(query);

    if (query.trim()) {
      linkStore.searchLinks(query);
    } else {
      // Reset to show links from current folder
      if (folderStore.currentFolderId) {
        linkStore.fetchLinksByFolder(folderStore.currentFolderId);
      }
    }
  };

  const handleCreateFolder = () => {
    setCreateFolderOpen(true);
  };

  const handleCloseCreateFolder = () => {
    setCreateFolderOpen(false);
  };

  const handleFolderSelect = (folderId: string | null) => {
    folderStore.setCurrentFolder(folderId);
    if (folderId) {
      linkStore.fetchLinksByFolder(folderId);
    }
    // Close sidebar on mobile after selection
    if (window.innerWidth < 768) {
      uiStore.setSidebarOpen(false);
    }
  };

  return (
    <>
      {/* Overlay for mobile */}
      {uiStore.sidebarOpen && (
        <div
          className={`sidebar-overlay ${uiStore.sidebarOpen ? "open" : ""}`}
          onClick={() => uiStore.setSidebarOpen(false)}
        />
      )}

      <Box className={`sidebar ${uiStore.sidebarOpen ? "open" : ""}`}>
        <Box className="sidebar-header">
          <Typography className="sidebar-title">My Folders</Typography>
          <Typography className="sidebar-subtitle">
            Organize your links
          </Typography>
        </Box>

        <Box className="sidebar-content">
          {/* Search Section */}
          <Box className="search-section">
            <TextField
              fullWidth
              placeholder="Search links..."
              value={searchQuery}
              onChange={handleSearch}
              size="small"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                },
              }}
            />
          </Box>

          {/* Folders Section */}
          <Box className="folder-section">
            <Box className="section-title">
              <Box className="flex justify-between align-center">
                <span>Folders</span>
                <Tooltip title="Create New Folder">
                  <IconButton
                    size="small"
                    onClick={handleCreateFolder}
                    sx={{ padding: "2px" }}
                  >
                    <Add fontSize="small" />
                  </IconButton>
                </Tooltip>
              </Box>
            </Box>

            <FolderTree
              folders={folderStore.folderTree}
              onFolderSelect={handleFolderSelect}
              currentFolderId={folderStore.currentFolderId}
            />
          </Box>
        </Box>

        {/* Create Folder Modal */}
        <CreateFolderModal
          open={createFolderOpen}
          onClose={handleCloseCreateFolder}
          parentFolderId={folderStore.currentFolderId}
        />
      </Box>
    </>
  );
});

export default Sidebar;
