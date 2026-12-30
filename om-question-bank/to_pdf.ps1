# Export every question-bank-unit-N.docx beside this script to PDF with Microsoft Word.
# Each file is converted from a copy in the temp folder with a fresh Word instance. The [string]
# casts matter: passing Join-Path results straight to Word stalled it here.
$work = Join-Path ([IO.Path]::GetTempPath()) "om-question-bank-pdf"
New-Item -ItemType Directory -Force $work | Out-Null

foreach ($n in 1..5) {
    $name = "question-bank-unit-$n"
    Copy-Item (Join-Path $PSScriptRoot "$name.docx") $work -Force
    $word = New-Object -ComObject Word.Application
    try {
        $word.Visible = $false
        $word.DisplayAlerts = 0
        [string]$in = Join-Path $work "$name.docx"
        [string]$out = Join-Path $work "$name.pdf"
        $doc = $word.Documents.Open($in, $false, $true)
        $doc.ExportAsFixedFormat($out, 17)
        $pages = $doc.ComputeStatistics(2)
        $doc.Close($false)
    }
    finally {
        $word.Quit()
    }
    Copy-Item (Join-Path $work "$name.pdf") $PSScriptRoot -Force
    "Unit ${n}: $pages pages"
}
