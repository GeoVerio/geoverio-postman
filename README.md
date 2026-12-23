# GeoVerio for Postman · 0.1.1

Six requests for four services, with a private environment template and response checks. This repository contains no credentials. The examples use a fixed set of HTTPS hosts and inherit bearer authentication at collection level.

## Try a request

1. Import `GeoVerio.postman_collection.json` and `GeoVerio.postman_environment.json` into a private Postman workspace. Select **GeoVerio private local**.
2. [Create a GeoVerio project](https://www.geoverio.com/register) and obtain a server key. Keep it only in the local value of `GEOVERIO_API_KEY`. Do not share, sync or export a populated environment. Leave redirects disabled. The pre-request script calls `pm.execution.skipRequest()` for a missing or blank value. Use a current Postman runtime with that API.
3. Open **IP Lookup | Public address**. Review the host and send the request. Check the HTTP status and test results. Every live request can consume your project allowance. Batch operations may use multiple units.
4. Use the [reference](https://www.geoverio.com/docs) to adjust parameters. Update matching assertions when changing the sample IP, gross pay or maximum suggestion count.

| Request | What to inspect |
| --- | --- |
| IP Lookup | Public DNS example, version and network details |
| Caller | IP of the runner visible to GeoVerio, potentially a proxy |
| Batch | Each returned IP and its inline error status |
| Address Autocomplete | Up to four labeled matches, including an empty list |
| Sales Tax Finder | Resolution status and decimal rate if resolved |
| Payroll | Gross and estimated net pay, plus the tax breakdown |

Treat displayed amounts as examples. Avoid customer records in shared requests. If a test fails, check the response status, account quota and sanitized error body before retrying. A skipped request can indicate a missing environment or local value.

## Offline verification

Run `node test.mjs` with Node.js 20 or later. No dependencies or API key are required. The local harness exercises the scripts with valid and invalid fixtures, including rate limiting and an inline batch error. It does not emulate Postman transport, import or authentication.

## License

[MIT](LICENSE)
