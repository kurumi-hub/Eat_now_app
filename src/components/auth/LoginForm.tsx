"use client";

import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import {
  Alert,
  Box,
  Button,
  Checkbox,
  CircularProgress,
  FormControlLabel,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import NextLink from "next/link";
import {
  useActionState,
  useId,
  useMemo,
  useState,
  type FormEvent,
} from "react";

import { login } from "@/app/auth/actions";
import { validateLoginValues } from "@/utils/validation";

import PasswordField from "./PasswordField";

type LoginFormProps = {
  initialEmail?: string;
  nextPath?: string;
  statusMessage?: string;
  initialError?: string;
};

export default function LoginForm({
  initialEmail = "",
  nextPath = "",
  statusMessage = "",
  initialError = "",
}: LoginFormProps) {
  const passwordInputId = useId();
  const [state, formAction, pending] = useActionState(login, null);
  const [values, setValues] = useState({
    email: initialEmail,
    password: "",
    remember: false,
  });
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [didSubmit, setDidSubmit] = useState(false);

  const validation = useMemo(() => validateLoginValues(values), [values]);
  const isSubmitDisabled =
    pending || !values.email.trim() || !values.password.trim();

  const getFieldError = (fieldName: "email" | "password") => {
    const localError =
      (touched[fieldName] || didSubmit) && validation.errors[fieldName]
        ? validation.errors[fieldName]
        : "";

    return state?.fieldErrors?.[fieldName] || localError || "";
  };

  const handleTextChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  };

  const handleRememberChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValues((current) => ({ ...current, remember: event.target.checked }));
  };

  const handleBlur = (event: React.FocusEvent<HTMLInputElement>) => {
    setTouched((current) => ({ ...current, [event.target.name]: true }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    setDidSubmit(true);

    if (pending || !validation.isValid) {
      event.preventDefault();
    }
  };

  return (
    <>
      <Box
        component="form"
        action={formAction}
        className="auth-form"
        noValidate
        onSubmit={handleSubmit}
      >
        <input type="hidden" name="next" value={nextPath} />
        <Stack spacing={2.5}>
          <Box className="auth-header">
            <Typography component="h1" className="auth-title">
              Chào mừng bạn trở lại
            </Typography>
            <Typography className="auth-description">
              Đăng nhập để tiếp tục khám phá món ngon quanh bạn.
            </Typography>
          </Box>

          {state?.error ? <Alert severity="error">{state.error}</Alert> : null}
          {initialError ? (
            <Alert severity="warning">{initialError}</Alert>
          ) : null}
          {statusMessage ? (
            <Alert severity="success">{statusMessage}</Alert>
          ) : null}

          <TextField
            label="Email"
            name="email"
            type="email"
            value={values.email}
            onChange={handleTextChange}
            onBlur={handleBlur}
            error={Boolean(getFieldError("email"))}
            helperText={getFieldError("email")}
            autoComplete="email"
            placeholder="nhap@email.com"
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailOutlinedIcon color="action" fontSize="small" />
                  </InputAdornment>
                ),
              },
            }}
          />

          <Box>
            <Box className="auth-field-row">
              <label htmlFor={passwordInputId} className="auth-field-label">
                Mật khẩu
              </label>
              <NextLink
                className="auth-inline-link"
                href={`/forgot-password${
                  values.email.trim()
                    ? `?email=${encodeURIComponent(values.email.trim())}`
                    : ""
                }`}
              >
                Quên mật khẩu?
              </NextLink>
            </Box>
            <PasswordField
              id={passwordInputId}
              name="password"
              value={values.password}
              onChange={handleTextChange}
              onBlur={handleBlur}
              errorMessage={getFieldError("password")}
              autoComplete="current-password"
              placeholder="Nhập mật khẩu"
            />
          </Box>

          <FormControlLabel
            control={
              <Checkbox
                name="remember"
                checked={values.remember}
                onChange={handleRememberChange}
              />
            }
            label="Ghi nhớ đăng nhập"
          />

          <Button
            fullWidth
            type="submit"
            variant="contained"
            disabled={isSubmitDisabled}
            startIcon={pending ? <CircularProgress color="inherit" size={18} /> : null}
          >
            {pending ? "Đang đăng nhập..." : "Đăng nhập"}
          </Button>

          <Typography variant="body2" sx={{ textAlign: "center" }}>
            Chưa có tài khoản?{" "}
            <NextLink className="auth-text-link" href="/register">
              Đăng ký ngay
            </NextLink>
          </Typography>
        </Stack>
      </Box>
    </>
  );
}
