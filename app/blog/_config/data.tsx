import arcadeLab from '@/../public/blog/covers/arcade_lab.png'
import arcadeLabX from '@/../public/blog/covers/arcade_lab_x.png'
import backstageMcpOauth from '@/../public/blog/covers/backstage_mcp_oauth.png'
import backstageMcpOauthX from '@/../public/blog/covers/backstage_mcp_oauth_x.png'
import blobStorageOptimization from '@/../public/blog/covers/blob_storage_optimization.png'
import blobStorageOptimizationX from '@/../public/blog/covers/blob_storage_optimization_x.png'
import buildHomeServer from '@/../public/blog/covers/building_home_server.png'
import buildHomeServerX from '@/../public/blog/covers/building_home_server_x.png'
import cloudgoat from '@/../public/blog/covers/cloudgoat_aws.png'
import cloudgoatX from '@/../public/blog/covers/cloudgoat_aws_x.png'
import developingMyOwnVcs from '@/../public/blog/covers/developing_my_own_vcs.png'
import developingMyOwnVcsX from '@/../public/blog/covers/developing_my_own_vcs_x.png'
import failingDisk from '@/../public/blog/covers/failing_disk.png'
import failingDiskX from '@/../public/blog/covers/failing_disk_x.png'
import fromJsonToSqlite from '@/../public/blog/covers/from_json_to_sqlite.png'
import fromJsonToSqliteX from '@/../public/blog/covers/from_json_to_sqlite_x.png'
import grpc from '@/../public/blog/covers/grpc.png'
import grpcX from '@/../public/blog/covers/grpc_x.png'
import lambdaDeployPipeline from '@/../public/blog/covers/lambda_deploy_pipeline.png'
import lambdaDeployPipelineX from '@/../public/blog/covers/lambda_deploy_pipeline_x.png'
import lambdaDeployPlatform from '@/../public/blog/covers/lambda_deploy_platform.png'
import lambdaDeployPlatformX from '@/../public/blog/covers/lambda_deploy_platform_x.png'
import llmPlatform from '@/../public/blog/covers/llm_platform.png'
import llmPlatformX from '@/../public/blog/covers/llm_platform_x.png'
import remoteStateManagement from '@/../public/blog/covers/remote_state_management.png'
import remoteStateManagementX from '@/../public/blog/covers/remote_state_management_x.png'
import selfHostedDevPlatform from '@/../public/blog/covers/self_hosted_dev_platform.png'
import selfHostedDevPlatformX from '@/../public/blog/covers/self_hosted_dev_platform_x.png'
import techConference from '@/../public/blog/covers/tech_conference.png'
import techConferenceX from '@/../public/blog/covers/tech_conference_x.png'
import tektonCicd from '@/../public/blog/covers/tekton_cicd.png'
import tektonCicdX from '@/../public/blog/covers/tekton_cicd_x.png'
import tmuxWorktree from '@/../public/blog/covers/tmux_worktree.png'
import tmuxWorktreeX from '@/../public/blog/covers/tmux_worktree_x.png'
import { BlogCover, BlogEntry } from '../_interfaces/blog'
import BLOG_METADATA from './metadata'

const COVERS: Record<number, BlogCover> = {
  46: {
    image: failingDisk,
    original: failingDisk,
    xImage: failingDiskX,
    alt: 'failing_disk',
    ogImage: '/blog/covers/failing_disk.png',
    ogImageX: '/blog/covers/failing_disk_x.png',
  },
  45: {
    image: failingDisk,
    original: failingDisk,
    xImage: failingDiskX,
    alt: 'failing_disk',
    ogImage: '/blog/covers/failing_disk.png',
    ogImageX: '/blog/covers/failing_disk_x.png',
  },
  44: {
    image: backstageMcpOauth,
    original: backstageMcpOauth,
    xImage: backstageMcpOauthX,
    alt: 'backstage_mcp_oauth',
    ogImage: '/blog/covers/backstage_mcp_oauth.png',
    ogImageX: '/blog/covers/backstage_mcp_oauth_x.png',
  },
  // TODO: placeholder cover until an llm-platform cover exists
  43: {
    image: llmPlatform,
    original: llmPlatform,
    xImage: llmPlatformX,
    alt: 'llm_platform',
    ogImage: '/blog/covers/llm_platform.png',
    ogImageX: '/blog/covers/llm_platform_x.png',
  },
  42: {
    image: selfHostedDevPlatform,
    original: selfHostedDevPlatform,
    xImage: selfHostedDevPlatformX,
    alt: 'self_hosted_dev_platform',
    ogImage: '/blog/covers/self_hosted_dev_platform.png',
    ogImageX: '/blog/covers/self_hosted_dev_platform_x.png',
  },
  41: {
    image: selfHostedDevPlatform,
    original: selfHostedDevPlatform,
    xImage: selfHostedDevPlatformX,
    alt: 'self_hosted_dev_platform',
    ogImage: '/blog/covers/self_hosted_dev_platform.png',
    ogImageX: '/blog/covers/self_hosted_dev_platform_x.png',
  },
  40: {
    image: grpc,
    original: grpc,
    xImage: grpcX,
    alt: 'grpc',
    ogImage: '/blog/covers/grpc.png',
    ogImageX: '/blog/covers/grpc_x.png',
  },
  39: {
    image: grpc,
    original: grpc,
    xImage: grpcX,
    alt: 'grpc',
    ogImage: '/blog/covers/grpc.png',
    ogImageX: '/blog/covers/grpc_x.png',
  },
  38: {
    image: cloudgoat,
    original: cloudgoat,
    xImage: cloudgoatX,
    alt: 'cloudgoat_aws',
    ogImage: '/blog/covers/cloudgoat_aws.png',
    ogImageX: '/blog/covers/cloudgoat_aws_x.png',
  },
  37: {
    image: cloudgoat,
    original: cloudgoat,
    xImage: cloudgoatX,
    alt: 'cloudgoat_aws',
    ogImage: '/blog/covers/cloudgoat_aws.png',
    ogImageX: '/blog/covers/cloudgoat_aws_x.png',
  },
  36: {
    image: cloudgoat,
    original: cloudgoat,
    xImage: cloudgoatX,
    alt: 'cloudgoat_aws',
    ogImage: '/blog/covers/cloudgoat_aws.png',
    ogImageX: '/blog/covers/cloudgoat_aws_x.png',
  },
  35: {
    image: cloudgoat,
    original: cloudgoat,
    xImage: cloudgoatX,
    alt: 'cloudgoat_aws',
    ogImage: '/blog/covers/cloudgoat_aws.png',
    ogImageX: '/blog/covers/cloudgoat_aws_x.png',
  },
  34: {
    image: cloudgoat,
    original: cloudgoat,
    xImage: cloudgoatX,
    alt: 'cloudgoat_aws',
    ogImage: '/blog/covers/cloudgoat_aws.png',
    ogImageX: '/blog/covers/cloudgoat_aws_x.png',
  },
  33: {
    image: lambdaDeployPlatform,
    original: lambdaDeployPlatform,
    xImage: lambdaDeployPlatformX,
    alt: 'lambda_platform',
    ogImage: '/blog/covers/lambda_platform.png',
    ogImageX: '/blog/covers/lambda_platform_x.png',
  },
  32: {
    image: buildHomeServer,
    original: buildHomeServer,
    xImage: buildHomeServerX,
    alt: 'build_home_server',
    ogImage: '/blog/covers/building_home_server.png',
    ogImageX: '/blog/covers/building_home_server_x.png',
  },
  31: {
    image: selfHostedDevPlatform,
    original: selfHostedDevPlatform,
    xImage: selfHostedDevPlatformX,
    alt: 'self_hosted_dev_platform',
    ogImage: '/blog/covers/self_hosted_dev_platform.png',
    ogImageX: '/blog/covers/self_hosted_dev_platform_x.png',
  },
  30: {
    image: buildHomeServer,
    original: buildHomeServer,
    xImage: buildHomeServerX,
    alt: 'build_home_server',
    ogImage: '/blog/covers/building_home_server.png',
    ogImageX: '/blog/covers/building_home_server_x.png',
  },
  29: {
    image: selfHostedDevPlatform,
    original: selfHostedDevPlatform,
    xImage: selfHostedDevPlatformX,
    alt: 'self_hosted_dev_platform',
    ogImage: '/blog/covers/self_hosted_dev_platform.png',
    ogImageX: '/blog/covers/self_hosted_dev_platform_x.png',
  },
  28: {
    image: arcadeLab,
    original: arcadeLab,
    xImage: arcadeLabX,
    alt: 'arcade_lab',
    ogImage: '/blog/covers/arcade_lab.png',
    ogImageX: '/blog/covers/arcade_lab_x.png',
  },
  27: {
    image: buildHomeServer,
    original: buildHomeServer,
    xImage: buildHomeServerX,
    alt: 'build_home_server',
    ogImage: '/blog/covers/building_home_server.png',
    ogImageX: '/blog/covers/building_home_server_x.png',
  },
  26: {
    image: selfHostedDevPlatform,
    original: selfHostedDevPlatform,
    xImage: selfHostedDevPlatformX,
    alt: 'self_hosted_dev_platform',
    ogImage: '/blog/covers/self_hosted_dev_platform.png',
    ogImageX: '/blog/covers/self_hosted_dev_platform_x.png',
  },
  25: {
    image: tmuxWorktree,
    original: tmuxWorktree,
    xImage: tmuxWorktreeX,
    alt: 'tmux_pane_controller',
    ogImage: '/blog/covers/tmux_worktree.png',
    ogImageX: '/blog/covers/tmux_worktree_x.png',
  },
  24: {
    image: buildHomeServer,
    original: buildHomeServer,
    xImage: buildHomeServerX,
    alt: 'build_home_server',
    ogImage: '/blog/covers/building_home_server.png',
    ogImageX: '/blog/covers/building_home_server_x.png',
  },
  23: {
    image: buildHomeServer,
    original: buildHomeServer,
    xImage: buildHomeServerX,
    alt: 'build_home_server',
    ogImage: '/blog/covers/building_home_server.png',
    ogImageX: '/blog/covers/building_home_server_x.png',
  },
  22: {
    image: buildHomeServer,
    original: buildHomeServer,
    xImage: buildHomeServerX,
    alt: 'build_home_server',
    ogImage: '/blog/covers/building_home_server.png',
    ogImageX: '/blog/covers/building_home_server_x.png',
  },
  21: {
    image: tmuxWorktree,
    original: tmuxWorktree,
    xImage: tmuxWorktreeX,
    alt: 'tmux_worktree',
    ogImage: '/blog/covers/tmux_worktree.png',
    ogImageX: '/blog/covers/tmux_worktree_x.png',
  },
  20: {
    image: arcadeLab,
    original: arcadeLab,
    xImage: arcadeLabX,
    alt: 'arcade_lab',
    ogImage: '/blog/covers/arcade_lab.png',
    ogImageX: '/blog/covers/arcade_lab_x.png',
  },
  19: {
    image: lambdaDeployPipeline,
    original: lambdaDeployPipeline,
    xImage: lambdaDeployPipelineX,
    alt: 'lambda_deploy',
    ogImage: '/blog/covers/lambda_deploy.png',
    ogImageX: '/blog/covers/lambda_deploy_x.png',
  },
  18: {
    image: buildHomeServer,
    original: buildHomeServer,
    xImage: buildHomeServerX,
    alt: 'build_home_server',
    ogImage: '/blog/covers/building_home_server.png',
    ogImageX: '/blog/covers/building_home_server_x.png',
  },
  17: {
    image: remoteStateManagement,
    original: remoteStateManagement,
    xImage: remoteStateManagementX,
    alt: 'remote_state_management',
    ogImage: '/blog/covers/remote_state_management.png',
    ogImageX: '/blog/covers/remote_state_management_x.png',
  },
  16: {
    image: buildHomeServer,
    original: buildHomeServer,
    xImage: buildHomeServerX,
    alt: 'build_home_server',
    ogImage: '/blog/covers/building_home_server.png',
    ogImageX: '/blog/covers/building_home_server_x.png',
  },
  15: {
    image: buildHomeServer,
    original: buildHomeServer,
    xImage: buildHomeServerX,
    alt: 'build_home_server',
    ogImage: '/blog/covers/building_home_server.png',
    ogImageX: '/blog/covers/building_home_server_x.png',
  },
  14: {
    image: fromJsonToSqlite,
    original: fromJsonToSqlite,
    xImage: fromJsonToSqliteX,
    alt: 'from-json-to-sqlite',
    ogImage: '/blog/covers/from_json_to_sqlite.png',
    ogImageX: '/blog/covers/from_json_to_sqlite_x.png',
  },
  13: {
    image: cloudgoat,
    original: cloudgoat,
    xImage: cloudgoatX,
    alt: 'cloudgoat_aws',
    ogImage: '/blog/covers/cloudgoat_aws.png',
    ogImageX: '/blog/covers/cloudgoat_aws_x.png',
  },
  12: {
    image: cloudgoat,
    original: cloudgoat,
    xImage: cloudgoatX,
    alt: 'cloudgoat_aws',
    ogImage: '/blog/covers/cloudgoat_aws.png',
    ogImageX: '/blog/covers/cloudgoat_aws_x.png',
  },
  10: {
    image: cloudgoat,
    original: cloudgoat,
    xImage: cloudgoatX,
    alt: 'cloudgoat_aws',
    ogImage: '/blog/covers/cloudgoat_aws.png',
    ogImageX: '/blog/covers/cloudgoat_aws_x.png',
  },
  9: {
    image: blobStorageOptimization,
    original: blobStorageOptimization,
    xImage: blobStorageOptimizationX,
    alt: 'blob_storage_optimization',
    ogImage: '/blog/covers/blob_storage_optimization.png',
    ogImageX: '/blog/covers/blob_storage_optimization_x.png',
  },
  8: {
    image: developingMyOwnVcs,
    original: developingMyOwnVcs,
    xImage: developingMyOwnVcsX,
    alt: 'developing_my_own_vcs',
    ogImage: '/blog/covers/developing_my_own_vcs.png',
    ogImageX: '/blog/covers/developing_my_own_vcs_x.png',
  },
  7: {
    image: buildHomeServer,
    original: buildHomeServer,
    xImage: buildHomeServerX,
    alt: 'build_home_server',
    ogImage: '/blog/covers/building_home_server.png',
    ogImageX: '/blog/covers/building_home_server_x.png',
  },
  6: {
    image: buildHomeServer,
    original: buildHomeServer,
    xImage: buildHomeServerX,
    alt: 'build_home_server',
    ogImage: '/blog/covers/building_home_server.png',
    ogImageX: '/blog/covers/building_home_server_x.png',
  },
  5: {
    image: buildHomeServer,
    original: buildHomeServer,
    xImage: buildHomeServerX,
    alt: 'build_home_server',
    ogImage: '/blog/covers/building_home_server.png',
    ogImageX: '/blog/covers/building_home_server_x.png',
  },
  4: {
    image: buildHomeServer,
    original: buildHomeServer,
    xImage: buildHomeServerX,
    alt: 'build_home_server',
    ogImage: '/blog/covers/building_home_server.png',
    ogImageX: '/blog/covers/building_home_server_x.png',
  },
  3: {
    image: lambdaDeployPipeline,
    original: lambdaDeployPipeline,
    xImage: lambdaDeployPipelineX,
    alt: 'lambda_deploy',
    ogImage: '/blog/covers/lambda_deploy.png',
    ogImageX: '/blog/covers/lambda_deploy_x.png',
  },
  2: {
    image: techConference,
    original: techConference,
    xImage: techConferenceX,
    alt: 'tech_conference',
    ogImage: '/blog/covers/tech_conference.png',
    ogImageX: '/blog/covers/tech_conference_x.png',
  },
  1: {
    image: tektonCicd,
    original: tektonCicd,
    xImage: tektonCicdX,
    alt: 'tekton_cicd',
    ogImage: '/blog/covers/tekton_cicd.png',
    ogImageX: '/blog/covers/tekton_cicd_x.png',
  },
}

const BLOG_ENTRIES: BlogEntry[] = BLOG_METADATA.map((meta) => ({
  ...meta,
  cover: COVERS[meta.id],
}))

export default BLOG_ENTRIES
