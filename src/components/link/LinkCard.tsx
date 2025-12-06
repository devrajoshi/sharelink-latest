import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  IconButton,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Chip,
  Box,
  Tooltip,
  Button,
} from "@mui/material";
import {
  Link as LinkIcon,
  OpenInNew,
  MoreVert,
  Edit,
  Delete,
  Share,
  Bookmark,
  BookmarkBorder,
  AccessTime,
} from "@mui/icons-material";
import { observer } from "mobx-react-lite";
import { Link as LinkType } from "../../types/models";
import "./LinkCard.scss";

interface LinkCardProps {
  link: LinkType;
}

const LinkCard: React.FC<LinkCardProps> = observer(({ link }) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const open = Boolean(anchorEl);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleOpenLink = () => {
    window.open(link.url, "_blank", "noopener,noreferrer");
  };

  const handleEdit = () => {
    // TODO: Implement edit functionality
    console.log("Edit link:", link);
    handleMenuClose();
  };

  const handleDelete = () => {
    // TODO: Implement delete functionality with confirmation
    console.log("Delete link:", link.id);
    handleMenuClose();
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: link.title,
        text: link.description,
        url: link.url,
      });
    } else {
      // Fallback to copying URL
      navigator.clipboard.writeText(link.url);
      // TODO: Show toast notification
    }
    handleMenuClose();
  };

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const getDomainFromUrl = (url: string) => {
    try {
      return new URL(url).hostname.replace("www.", "");
    } catch {
      return url;
    }
  };

  const truncateText = (text: string, maxLength: number) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + "...";
  };

  return (
    <>
      <Card className="link-card" onClick={handleOpenLink}>
        <CardContent className="card-content">
          {/* Header */}
          <Box className="card-header">
            <Box className="link-info">
              <Typography
                variant="h6"
                className="link-title"
                title={link.title}
              >
                {truncateText(link.title, 50)}
              </Typography>
              <Typography
                variant="body2"
                className="link-domain"
                color="text.secondary"
              >
                {getDomainFromUrl(link.url)}
              </Typography>
            </Box>

            <Box className="card-actions">
              <Tooltip title={isBookmarked ? "Remove bookmark" : "Bookmark"}>
                <IconButton
                  size="small"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleBookmark();
                  }}
                  className="bookmark-button"
                >
                  {isBookmarked ? <Bookmark /> : <BookmarkBorder />}
                </IconButton>
              </Tooltip>

              <Tooltip title="More options">
                <IconButton
                  size="small"
                  onClick={handleMenuOpen}
                  className="more-button"
                >
                  <MoreVert />
                </IconButton>
              </Tooltip>
            </Box>
          </Box>

          {/* Description */}
          {link.description && (
            <Typography
              variant="body2"
              className="link-description"
              color="text.secondary"
            >
              {truncateText(link.description, 120)}
            </Typography>
          )}

          {/* Tags */}
          {link.tags && link.tags.length > 0 && (
            <Box className="tags-container">
              {link.tags.slice(0, 3).map((tag, index) => (
                <Chip
                  key={index}
                  label={tag}
                  size="small"
                  className="tag-chip"
                  variant="outlined"
                />
              ))}
              {link.tags.length > 3 && (
                <Chip
                  label={`+${link.tags.length - 3}`}
                  size="small"
                  className="tag-chip more-tags"
                  variant="outlined"
                />
              )}
            </Box>
          )}

          {/* Footer */}
          <Box className="card-footer">
            <Box className="link-meta">
              <Box className="created-date">
                <AccessTime className="date-icon" />
                <Typography variant="caption" color="text.secondary">
                  {formatDate(link.createdAt)}
                </Typography>
              </Box>
            </Box>

            <Button
              variant="outlined"
              size="small"
              startIcon={<OpenInNew />}
              onClick={(e) => {
                e.stopPropagation();
                handleOpenLink();
              }}
              className="open-button"
            >
              Open
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* Context Menu */}
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleMenuClose}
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
          <ListItemText>Edit Link</ListItemText>
        </MenuItem>

        <MenuItem onClick={handleShare}>
          <ListItemIcon>
            <Share fontSize="small" />
          </ListItemIcon>
          <ListItemText>Share Link</ListItemText>
        </MenuItem>

        <MenuItem onClick={handleDelete} sx={{ color: "error.main" }}>
          <ListItemIcon>
            <Delete fontSize="small" color="error" />
          </ListItemIcon>
          <ListItemText>Delete Link</ListItemText>
        </MenuItem>
      </Menu>
    </>
  );
});

export default LinkCard;
