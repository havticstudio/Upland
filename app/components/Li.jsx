import Link from "next/link";
import React from "react";

const Li = ({ href, className, liText }) => {
  return (
    <Link className={`${className}`} href={href}>
      <li>{liText}</li>
    </Link>
  );
};

export default Li;
