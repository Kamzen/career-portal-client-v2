import React, { useState, useEffect } from "react";
import { Editor } from "react-draft-wysiwyg";
import { EditorState, ContentState, convertToRaw } from "draft-js";
import draftToHtml from "draftjs-to-html";
import htmlToDraft from "html-to-draftjs";
import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";
import "./RichTextEditor.css";
import { Box, FormHelperText, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";

const RichTextEditor = ({
  value = "",
  onChange,
  onBlur,
  error,
  helperText,
  label,
  placeholder = "Enter description...",
  disabled = false,
  minHeight = 200
}) => {
  const [editorState, setEditorState] = useState(() => {
    if (value) {
      const contentBlock = htmlToDraft(value);
      if (contentBlock) {
        const contentState = ContentState.createFromBlockArray(
          contentBlock.contentBlocks
        );
        return EditorState.createWithContent(contentState);
      }
    }
    return EditorState.createEmpty();
  });

  useEffect(() => {
    if (value && !editorState.getCurrentContent().hasText()) {
      const contentBlock = htmlToDraft(value);
      if (contentBlock) {
        const contentState = ContentState.createFromBlockArray(
          contentBlock.contentBlocks
        );
        setEditorState(EditorState.createWithContent(contentState));
      }
    }
  }, [value, editorState]);

  const handleEditorStateChange = (newEditorState) => {
    setEditorState(newEditorState);
    const htmlContent = draftToHtml(
      convertToRaw(newEditorState.getCurrentContent())
    );
    if (onChange) {
      onChange(htmlContent);
    }
  };

  const handleBlur = () => {
    if (onBlur) {
      onBlur();
    }
  };

  return (
    <Box sx={{ width: "100%" }}>
      {label && (
        <Typography
          variant="body2"
          sx={{
            mb: 1,
            fontWeight: 500,
            color: error ? "error.main" : "text.primary"
          }}
        >
          {label}
        </Typography>
      )}
      <Box
        sx={{
          border: (theme) =>
            `1px solid ${
              error
                ? theme.palette.error.main
                : alpha(theme.palette.divider, 0.5)
            }`,
          borderRadius: 1,
          overflow: "hidden",
          backgroundColor: disabled
            ? "action.disabledBackground"
            : "transparent",
          "&:hover": {
            borderColor: error ? "error.main" : "primary.main"
          },
          "&:focus-within": {
            borderColor: error ? "error.main" : "primary.main",
            borderWidth: 2
          },
          "& .rdw-editor-wrapper": {
            width: "100%"
          },
          "& .rdw-editor-toolbar": {
            backgroundColor: (theme) =>
              theme.palette.mode === "dark"
                ? alpha(theme.palette.background.paper, 0.8)
                : alpha(theme.palette.grey[50], 0.8),
            border: "none",
            borderBottom: (theme) => `1px solid ${theme.palette.divider}`,
            padding: "8px",
            marginBottom: 0
          },
          "& .rdw-option-wrapper": {
            backgroundColor: "transparent",
            border: "1px solid transparent",
            minWidth: 26,
            height: 26,
            "&:hover": {
              backgroundColor: (theme) =>
                alpha(theme.palette.primary.main, 0.1),
              borderColor: (theme) => alpha(theme.palette.primary.main, 0.3)
            }
          },
          "& .rdw-option-active": {
            backgroundColor: (theme) => alpha(theme.palette.primary.main, 0.2),
            borderColor: (theme) => theme.palette.primary.main
          },
          "& .rdw-dropdown-wrapper": {
            backgroundColor: "transparent",
            border: "1px solid transparent",
            "&:hover": {
              backgroundColor: (theme) =>
                alpha(theme.palette.primary.main, 0.1),
              borderColor: (theme) => alpha(theme.palette.primary.main, 0.3)
            }
          },
          "& .rdw-editor-main": {
            padding: "12px",
            minHeight: minHeight,
            backgroundColor: (theme) => theme.palette.background.paper,
            color: (theme) => theme.palette.text.primary,
            fontSize: "14px",
            lineHeight: 1.6
          },
          "& .public-DraftEditorPlaceholder-root": {
            color: (theme) => theme.palette.text.secondary,
            opacity: 0.6
          },
          "& .public-DraftEditor-content": {
            minHeight: minHeight - 24
          }
        }}
      >
        <Editor
          editorState={editorState}
          onEditorStateChange={handleEditorStateChange}
          onBlur={handleBlur}
          placeholder={placeholder}
          readOnly={disabled}
          toolbar={{
            options: [
              "inline",
              "blockType",
              "fontSize",
              "fontFamily",
              "list",
              "textAlign",
              "link",
              "emoji",
              "image",
              "colorPicker",
              "remove",
              "history"
            ],
            inline: {
              options: [
                "bold",
                "italic",
                "underline",
                "strikethrough",
                "superscript",
                "subscript"
              ]
            },
            blockType: {
              inDropdown: true,
              options: ["Normal", "H1", "H2", "H3", "H4", "H5", "H6"],
              className: undefined,
              component: undefined,
              dropdownClassName: undefined
            },
            fontSize: {
              options: [8, 9, 10, 11, 12, 14, 16, 18, 24, 30, 36, 48, 60, 72, 96]
            },
            fontFamily: {
              options: [
                "Arial",
                "Georgia",
                "Impact",
                "Tahoma",
                "Times New Roman",
                "Verdana"
              ]
            },
            list: {
              inDropdown: false,
              options: ["unordered", "ordered", "indent", "outdent"]
            },
            textAlign: {
              inDropdown: false,
              options: ["left", "center", "right", "justify"]
            },
            link: {
              inDropdown: false,
              showOpenOptionOnHover: true,
              defaultTargetOption: "_self",
              options: ["link", "unlink"],
              linkCallback: undefined
            },
            emoji: {
              className: undefined,
              component: undefined,
              popupClassName: undefined,
              emojis: [
                "😀",
                "😁",
                "😂",
                "😃",
                "😉",
                "😋",
                "😎",
                "😍",
                "😗",
                "🤗",
                "🤔",
                "😣",
                "😫",
                "😴",
                "😌",
                "🤓",
                "😛",
                "😜",
                "😠",
                "😇",
                "😷",
                "😈",
                "👻",
                "😺",
                "😸",
                "😹",
                "😻",
                "😼",
                "😽",
                "🙀",
                "🙈",
                "🙉",
                "🙊",
                "👼",
                "👮",
                "🕵",
                "💂",
                "👳",
                "🎅",
                "👸",
                "👰",
                "👲",
                "🙍",
                "🙇",
                "🚶",
                "🏃",
                "💃",
                "⛷",
                "🏂",
                "🏌",
                "🏄",
                "🚣",
                "🏊",
                "⛹",
                "🏋",
                "🚴",
                "👫",
                "💪",
                "👈",
                "👉",
                "☝",
                "👆",
                "🖕",
                "👇",
                "✌",
                "🖖",
                "🤘",
                "🖐",
                "👌",
                "👍",
                "👎",
                "✊",
                "👊",
                "👏",
                "🙌",
                "🙏",
                "🐵",
                "🐶",
                "🐇",
                "🐥",
                "🐸",
                "🐌",
                "🐛",
                "🐜",
                "🐝",
                "🍉",
                "🍄",
                "🍔",
                "🍤",
                "🍨",
                "🍪",
                "🎂",
                "🍰",
                "🍾",
                "🍷",
                "🍸",
                "🍺",
                "🌍",
                "🚑",
                "⏰",
                "🌙",
                "🌝",
                "🌞",
                "⭐",
                "🌟",
                "🌠",
                "🌨",
                "🌩",
                "⛄",
                "🔥",
                "🎄",
                "🎈",
                "🎉",
                "🎊",
                "🎁",
                "🎗",
                "🏀",
                "🏈",
                "🎲",
                "🔇",
                "🔈",
                "📣",
                "🔔",
                "🎵",
                "🎷",
                "💰",
                "🖊",
                "📅",
                "✅",
                "❎",
                "💯"
              ]
            },
            image: {
              className: undefined,
              component: undefined,
              popupClassName: undefined,
              urlEnabled: true,
              uploadEnabled: true,
              alignmentEnabled: true,
              uploadCallback: undefined,
              previewImage: false,
              inputAccept: "image/gif,image/jpeg,image/jpg,image/png,image/svg",
              alt: { present: false, mandatory: false },
              defaultSize: {
                height: "auto",
                width: "auto"
              }
            },
            colorPicker: {
              className: undefined,
              component: undefined,
              popupClassName: undefined,
              colors: [
                "rgb(97,189,109)",
                "rgb(26,188,156)",
                "rgb(84,172,210)",
                "rgb(44,130,201)",
                "rgb(147,101,184)",
                "rgb(71,85,119)",
                "rgb(204,204,204)",
                "rgb(65,168,95)",
                "rgb(0,168,133)",
                "rgb(61,142,185)",
                "rgb(41,105,176)",
                "rgb(85,57,130)",
                "rgb(40,50,78)",
                "rgb(0,0,0)",
                "rgb(247,218,100)",
                "rgb(251,160,38)",
                "rgb(235,107,86)",
                "rgb(226,80,65)",
                "rgb(163,143,132)",
                "rgb(239,239,239)",
                "rgb(255,255,255)",
                "rgb(250,197,28)",
                "rgb(243,121,52)",
                "rgb(209,72,65)",
                "rgb(184,49,47)",
                "rgb(124,112,107)",
                "rgb(209,213,216)"
              ]
            },
            remove: { className: undefined, component: undefined },
            history: {
              inDropdown: false,
              options: ["undo", "redo"],
              className: undefined,
              component: undefined,
              dropdownClassName: undefined
            }
          }}
        />
      </Box>
      {helperText && (
        <FormHelperText error={error} sx={{ mx: 1.75, mt: 0.5 }}>
          {helperText}
        </FormHelperText>
      )}
    </Box>
  );
};

export default RichTextEditor;
