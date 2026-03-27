import { SearchProps } from "@/types/props";
import { Box, TextField } from "@mui/material";
import { SearchIcon } from "lucide-react";
import { useState } from "react";

function SearchBox({ placeholder }: SearchProps) {
  const [searchFocused, setSearchFocused] = useState(false);

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        borderRadius: 3,
        px: 1.5,
        height: 40,
        width: 500,
        outline: searchFocused ? "2px solid var(--color-primary)" : "2px solid transition",
        backgroundColor: "var(--color-neutral)",
        transition: "outline-color 0.2s"
      }}
    >
      <SearchIcon size={18} color={searchFocused ? "var(--color-primary)" : "white"} className="mr-3 duration-150" />
      <TextField
        placeholder={placeholder ? placeholder : "Search..."}
        fullWidth
        size="small"
        variant="standard"
        onFocus={() => setSearchFocused(true)}
        onBlur={() => setSearchFocused(false)}
        sx={{
          py: 0,
          "& input::placeholder": {
            color: "white",
            opacity: 0.6,
            fontSize: 14,
          },
          "& input": {
            color: "white",
            padding: 0,
          },
          "& .MuiInput-underline:before": {
            borderBottom: "none",
          },
          "& .MuiInput-underline:after": {
            borderBottom: "none",
          },
          "& .MuiInput-underline:hover:not(.Mui-disabled):before": {
            borderBottom: "none",
          },
        }}
      />
    </Box>
  );
}

export default SearchBox;
