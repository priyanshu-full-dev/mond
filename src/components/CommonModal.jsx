"use client";

import React from "react";
import { Modal, Button } from "react-bootstrap";
import "./CommonModal.css";

const CommonModal = ({
  show,
  onHide,
  title,
  children,
  footer = false,
  showHeader = true,
  size = "md",
  centered = false,
  backdrop = true,
  keyboard = true,
  className,
  defaultPadding,
}) => {
  return (
    <Modal
      show={show}
      onHide={onHide}
      size={size}
      centered={centered}
      backdrop={backdrop}
      keyboard={keyboard}
      className={className}
    >
      {showHeader && (
        <Modal.Header>
          <Modal.Title>{title}</Modal.Title>
          <i
            className="fa-solid fa-xmark ms-auto fs-3 cursor-pointer p-2"
            onClick={onHide}
          ></i>
        </Modal.Header>
      )}
      <Modal.Body className={defaultPadding}>{children}</Modal.Body>
      {footer !== false && (
        <Modal.Footer>
          {footer || (
            <>
              <Button variant="secondary" onClick={onHide}>
                Close
              </Button>
            </>
          )}
        </Modal.Footer>
      )}
    </Modal>
  );
};

export default CommonModal;
