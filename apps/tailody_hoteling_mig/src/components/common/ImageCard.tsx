import React from "react";

type ImageType = string;

type ImageCardProps = {
  image?: ImageType;
  title?: string;
  titleClassName?: string;
  text?: string;
  imageClassName?: string;
  additionalEl?: React.ReactNode;
};

const ImageCard: React.FC<ImageCardProps> = ({
  image,
  title,
  titleClassName = "",
  text,
  imageClassName = "",
  additionalEl,
}) => {
  const containerStyle = {
    padding: "0.5rem",
    backgroundColor: "white",
    borderRadius: "0.75rem",
    border: "1px solid #f1f1f1",
    display: "flex",
    flexDirection: "column" as const,
    justifyContent: "flex-start",
    alignItems: "center",
    gap: "0.5rem",
  };

  const imageContainerStyle = {
    width: "120px",
    height: "100px",
    backgroundColor: "#f6f6f6",
    borderRadius: "0.5rem",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  };

  const titleStyle = {
    textAlign: "center" as const,
    fontSize: "0.875rem",
    fontWeight: 600,
  };

  const textStyle = {
    textAlign: "center" as const,
    color: "#bbbbbb",
    fontSize: "0.75rem",
    fontWeight: 500,
  };

  return (
    <section style={containerStyle}>
      <div style={imageContainerStyle}>
        <img
          src={image}
          alt={title || ""}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            ...(imageClassName && { className: imageClassName }),
          }}
        />
      </div>

      {title && (
        <p
          style={{
            ...titleStyle,
            ...(titleClassName && { className: titleClassName }),
          }}
        >
          {title}
        </p>
      )}

      {text && <p style={textStyle}>{text}</p>}

      {additionalEl}
    </section>
  );
};

export default ImageCard;
