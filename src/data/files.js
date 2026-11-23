import { getUser } from '@/data/users'
import { groupBy } from '@/lib/collections'

export const FILE_KIND = {
  pdf: { label: 'PDF', tone: 'danger' },
  image: { label: 'Image', tone: 'purple' },
  doc: { label: 'Document', tone: 'brand' },
  sheet: { label: 'Sheet', tone: 'success' },
}

const FILES = [
  {
    id: 'f-01',
    name: 'UX_Research_Summary.pdf',
    kind: 'pdf',
    projectId: 'p-alpha',
    uploadedBy: 'u-mohamed-ahmed',
    uploadedAt: '2025-12-09T14:20:00',
    sizeKb: 2400,
  },
  {
    id: 'f-02',
    name: 'Dashboard_Layout_Board.png',
    kind: 'image',
    projectId: 'p-alpha',
    uploadedBy: 'u-mahmoud-farrag',
    uploadedAt: '2025-12-08T11:05:00',
    sizeKb: 860,
  },
  {
    id: 'f-03',
    name: 'Database_Schema_v2.sql',
    kind: 'doc',
    projectId: 'p-septioo',
    uploadedBy: 'u-sohaib-rady',
    uploadedAt: '2025-12-07T16:40:00',
    sizeKb: 48,
  },
  {
    id: 'f-04',
    name: 'Q4_Sales_Report.xlsx',
    kind: 'sheet',
    projectId: 'p-septioo',
    uploadedBy: 'u-anas-mohamed',
    uploadedAt: '2025-12-05T09:30:00',
    sizeKb: 1320,
  },
  {
    id: 'f-05',
    name: 'Field_App_Flows.pdf',
    kind: 'pdf',
    projectId: 'p-nova',
    uploadedBy: 'u-adham-mohamed',
    uploadedAt: '2025-12-03T13:15:00',
    sizeKb: 3100,
  },
  {
    id: 'f-06',
    name: 'Onboarding_Copy.docx',
    kind: 'doc',
    projectId: 'p-alpha',
    uploadedBy: 'u-gaia-emam',
    uploadedAt: '2025-12-01T10:00:00',
    sizeKb: 210,
  },
]

const byNewest = (a, b) => b.uploadedAt.localeCompare(a.uploadedAt)

const toFileRow = (file) => ({
  id: file.id,
  name: file.name,
  tone: FILE_KIND[file.kind].tone,
  uploader: getUser(file.uploadedBy).name,
  uploadedAt: file.uploadedAt,
})

const FILES_NEWEST_FIRST = FILES.toSorted(byNewest)

const FILES_BY_PROJECT = groupBy(FILES_NEWEST_FIRST, (file) => file.projectId)

export const getRecentFileRows = (limit) => FILES_NEWEST_FIRST.slice(0, limit).map(toFileRow)

export const getProjectFileRows = (projectId) =>
  (FILES_BY_PROJECT.get(projectId) ?? []).map(toFileRow)

export const countProjectFiles = (projectId) => FILES_BY_PROJECT.get(projectId)?.length ?? 0
