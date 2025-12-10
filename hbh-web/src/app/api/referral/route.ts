import { NextRequest, NextResponse } from "next/server";
import pool from "@/lib/db";

// Basic input cleaning/conversion; keep server-side logic source of truth
function toNum(v: unknown) {
  if (v === null || v === undefined) return null;
  const n = Number(String(v).replace(/[, ]/g, ""));
  return Number.isFinite(n) ? n : null;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const email = typeof body.email === "string" ? body.email.trim() : null;
    const phone = typeof body.phone === "string" ? body.phone.trim() : null;
    const state = typeof body.state === "string" ? body.state.trim() : null;
    const county = typeof body.county === "string" ? body.county.trim() : null;

    const monthlyIncome = toNum(body.monthlyIncome);
    const income = monthlyIncome ? monthlyIncome * 12 : null; // Convert to annual for storage
    const monthlyDebt = toNum(body.monthlyDebt);
    const creditScore = toNum(body.creditScore);
    const estLoan = toNum(body.estLoanAmount);
    const dti = toNum(body.dti);
    const fhaLimit = toNum(body.fhaLimit);

    const text = `
      insert into leads
      (email, phone, state, county, income, monthly_debt, credit_score, est_loan_amount, dti, fha_limit, notes)
      values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
      returning id
    `;
    const values = [
      email, phone, state, county, income, monthlyDebt, creditScore, estLoan, dti, fhaLimit, "MVP referral intake"
    ];

    const { rows } = await pool.query(text, values);
    return NextResponse.json({ ok: true, id: rows[0].id });
  } catch (e) {
    console.error("Referral insert error:", e);
    return NextResponse.json({ ok: false, error: "db_insert_failed" }, { status: 500 });
  }
}
