import * as React from "react";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Slide from "@mui/material/Slide";
import { Delete } from "@mui/icons-material";
import { deleteGame } from "../services/games";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { IconButton } from "@mui/material";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export function ModalDeleteGame({ game }) {
  const [open, setOpen] = React.useState(false);
  const queryClient = useQueryClient();

  const { mutate: removeGame, isPending } = useMutation({
    mutationFn: ({ id, coverPath }) => deleteGame(id, coverPath),
    onSuccess: () => {
      toast.success("Juego eliminado correctamente");
      queryClient.invalidateQueries(["games"]);
      handleClose(false);
    },
    onError: (error) => {
      toast.error(error.message || "Error al eliminar el juego");
    },
  });

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <React.Fragment>
      <IconButton onClick={handleClickOpen}>
        <Delete />
      </IconButton>
      <Dialog
        open={open}
        slots={{
          transition: Transition,
        }}
        keepMounted
        onClose={handleClose}
        aria-describedby="alert-dialog-slide-description"
      >
        <DialogTitle sx={{ fontWeight: "bold" }}>
          ¿Eliminar "{game.name}"?
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-slide-description">
            Esta acción no se puede deshacer. El juego será eliminado
            permanentemente.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <button
            onClick={handleClose}
            className="px-4 py-2 rounded-md bg-zinc-900 hover:bg-zinc-950 text-white transition cursor-pointer"
          >
            Cancelar
          </button>
          <button
            onClick={() =>
              removeGame({ id: game.id, coverPath: game.cover_path })
            }
            disabled={isPending}
            className="px-4 py-2 rounded-md bg-red-600 hover:bg-red-700 text-white transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Sí, eliminar
          </button>
        </DialogActions>
      </Dialog>
    </React.Fragment>
  );
}
