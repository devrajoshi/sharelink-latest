import React, { useEffect } from "react";
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Chip,
  IconButton,
  Tooltip,
  Grid,
} from "@mui/material";
import {
  Add,
  Link as LinkIcon,
  FolderOpen,
  Search,
  Refresh,
} from "@mui/icons-material";
import { observer } from "mobx-react-lite";
import { useStore } from "../../hooks/useStore";
import LinkCard from "../link/LinkCard";
import AddLinkModal from "../link/AddLinkModal";
import "./Dashboard.scss";

const Dashboard: React.FC = observer(() => {
  const { folderStore, linkStore, uiStore } = useStore();
  const [addLinkOpen, setAddLinkOpen] = React.useState(false);

  useEffect(() => {
    // Load initial data
    folderStore.fetchFolders();
  }, [folderStore]);

  const handleAddLink = () => {
    setAddLinkOpen(true);
  };

  const handleCloseAddLink = () => {
    setAddLinkOpen(false);
  };

  const handleRefresh = () => {
    if (folderStore.currentFolderId) {
      linkStore.fetchLinksByFolder(folderStore.currentFolderId);
    }
    folderStore.fetchFolders();
  };

  const getCurrentFolderName = () => {
    if (folderStore.currentFolder) {
      return folderStore.currentFolder.name;
    }
    return "All Links";
  };

  const getTotalLinks = () => {
    return linkStore.links.length;
  };

  return (
    <Box className="dashboard">
      {/* Header */}
      <Box className="dashboard-header">
        <Box className="header-content">
          <Typography variant="h4" className="dashboard-title">
            {getCurrentFolderName()}
          </Typography>
          <Typography variant="body1" className="dashboard-subtitle">
            {getTotalLinks()} links saved
          </Typography>
        </Box>

        <Box className="header-actions">
          <Tooltip title="Refresh">
            <IconButton onClick={handleRefresh}>
              <Refresh />
            </IconButton>
          </Tooltip>

          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={handleAddLink}
            className="add-link-button"
          >
            Add Link
          </Button>
        </Box>
      </Box>

      {/* Stats Cards */}
      <Grid container component="div" spacing={3} className="stats-grid">
        {/* <Grid item component="div" xs={12} sm={6} md={3}> */}
        <Card className="stat-card">
          <CardContent>
            <Box className="stat-content">
              <LinkIcon className="stat-icon" />
              <Box>
                <Typography variant="h6" className="stat-number">
                  {getTotalLinks()}
                </Typography>
                <Typography variant="body2" className="stat-label">
                  Total Links
                </Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* <Grid item component="div" xs={12} sm={6} md={3}> */}
      <Card className="stat-card">
        <CardContent>
          <Box className="stat-content">
            <FolderOpen className="stat-icon" />
            <Box>
              <Typography variant="h6" className="stat-number">
                {folderStore.folders.length}
              </Typography>
              <Typography variant="body2" className="stat-label">
                Folders
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>
      {/* </Grid> */}

      {/* <Grid item component="div" xs={12} sm={6} md={3}> */}
      <Card className="stat-card">
        <CardContent>
          <Box className="stat-content">
            <Search className="stat-icon" />
            <Box>
              <Typography variant="h6" className="stat-number">
                {linkStore.searchQuery ? "Searching" : "All"}
              </Typography>
              <Typography variant="body2" className="stat-label">
                View Mode
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>
      {/* </Grid> */}

      {/* <Grid item component="div" xs={12} sm={6} md={3}> */}
      <Card className="stat-card">
        <CardContent>
          <Box className="stat-content">
            <Box className="stat-icon" sx={{ color: "success.main" }}>
              ✓
            </Box>
            <Box>
              <Typography variant="h6" className="stat-number">
                Active
              </Typography>
              <Typography variant="body2" className="stat-label">
                Status
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>
      {/* </Grid> */}
      {/* </Grid> */}

      {/* Links Grid */}
      <Box className="links-section">
        <Typography variant="h5" className="section-title">
          Links
          {linkStore.searchQuery && (
            <Chip
              label={`Search: "${linkStore.searchQuery}"`}
              size="small"
              className="search-chip"
            />
          )}
        </Typography>

        {linkStore.isLoading ? (
          <Box className="loading-state">
            <Typography>Loading links...</Typography>
          </Box>
        ) : linkStore.links.length === 0 ? (
          <Box className="empty-state">
            <LinkIcon className="empty-icon" />
            <Typography variant="h6" className="empty-title">
              No links found
            </Typography>
            <Typography variant="body2" className="empty-subtitle">
              {linkStore.searchQuery
                ? "Try adjusting your search terms"
                : "Add your first link to get started"}
            </Typography>
            {!linkStore.searchQuery && (
              <Button
                variant="contained"
                startIcon={<Add />}
                onClick={handleAddLink}
                className="empty-action"
              >
                Add Your First Link
              </Button>
            )}
          </Box>
        ) : (
          <Grid container spacing={3} className="links-grid">
            {linkStore.filteredLinks.map((link) => (
              // <Grid item xs={12} sm={6} md={4} lg={3} key={link.id}>
              //   <LinkCard link={link} />
              // </Grid>
              <p>grid here</p>
            ))}
          </Grid>
        )}
      </Box>

      {/* Add Link Modal */}
      <AddLinkModal
        open={addLinkOpen}
        onClose={handleCloseAddLink}
        folderId={folderStore.currentFolderId || undefined}
      />
    </Box>
  );
});

export default Dashboard;
