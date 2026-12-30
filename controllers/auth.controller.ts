import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import AccountUser from "../models/account-user.model";
import AccountCompany from "../models/account-company.model";

const clearAuthCookie = (res: Response) => {
  const isProduction = process.env.NODE_ENV === "production";
  const sameSite = (process.env.COOKIE_SAMESITE as "lax" | "strict" | "none") || "lax";
  res.clearCookie("token", {
    httpOnly: true,
    secure: isProduction,
    sameSite: sameSite
  });
};

export const check = async (req: Request, res: Response) => {
  try {
    const token = req.cookies.token;

    if(!token) {
      res.json({
        code: "error",
        message: "Token không hợp lệ!"
      });
      return;
    }

    const decoded = jwt.verify(token, `${process.env.JWT_SECRET}`) as jwt.JwtPayload; // Giải mã token
    const { id, email } = decoded;

    // Tìm user
    const existAccountUser = await AccountUser.findOne({
      _id: id,
      email: email
    });

    if(existAccountUser) {
      const infoUser = {
        id: existAccountUser.id,
        fullName: existAccountUser.fullName,
        email: existAccountUser.email,
        avatar: existAccountUser.avatar,
        phone: existAccountUser.phone,
      };

      res.json({
        code: "success",
        message: "Token hợp lệ!",
        infoUser: infoUser
      });
      return;
    }

    // Tìm company
    const existAccountCompany = await AccountCompany.findOne({
      _id: id,
      email: email
    });

    if(existAccountCompany) {
      const infoCompany = {
        id: existAccountCompany.id,
        companyName: existAccountCompany.companyName,
        email: existAccountCompany.email,
        city: existAccountCompany.city,
        address: existAccountCompany.address,
        companyModel: existAccountCompany.companyModel,
        companyEmployees: existAccountCompany.companyEmployees,
        workingTime: existAccountCompany.workingTime,
        workOvertime: existAccountCompany.workOvertime,
        description: existAccountCompany.description,
        logo: existAccountCompany.logo,
        phone: existAccountCompany.phone,
      };

      res.json({
        code: "success",
        message: "Token hợp lệ!",
        infoCompany: infoCompany
      });
      return;
    }

    if(!existAccountUser && !existAccountCompany) {
      clearAuthCookie(res);
      res.json({
        code: "error",
        message: "Token không hợp lệ!"
      });
    }
  } catch (error) {
    clearAuthCookie(res);
    res.json({
      code: "error",
      message: "Token không hợp lệ!"
    });
  }
}

export const logout = async (req: Request, res: Response) => {
  clearAuthCookie(res);
  res.json({
    code: "success",
    message: "Đã đăng xuất!"
  });
}